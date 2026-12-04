const http = require('http');
const fs = require('fs');
const path = require('path');

// Configuração
const API_URL = 'http://localhost:3000';
const TESTS_LOG_FILE = path.join(__dirname, 'tests_report.md');

// Dados de teste
const testUsers = [
  { email: 'joao@example.com', password: 'senha123' },
  { email: 'maria@example.com', password: 'senha456' },
  { email: 'pedro@example.com', password: 'senha789' }
];

const testProducts = ['prod-001', 'prod-002', 'prod-003', 'prod-004', 'prod-005', 'prod-006'];

// Armazenar resultados dos testes
let testResults = [];
let authToken = '';
let currentUserId = '';

// Funções auxiliares
function log(message) {
  console.log(`[${new Date().toISOString()}] ${message}`);
}

function makeRequest(method, path, body = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const url = new URL(API_URL + path);
    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      method: method,
      headers: {
        'Content-Type': 'application/json',
        ...headers
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        try {
          const responseBody = data ? JSON.parse(data) : {};
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            body: responseBody,
            rawBody: data
          });
        } catch (e) {
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            body: null,
            rawBody: data,
            parseError: e.message
          });
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

// Validadores de JSON Schema
function validateSchema(data, schema) {
  const errors = [];

  if (schema.type === 'object') {
    if (typeof data !== 'object' || data === null || Array.isArray(data)) {
      errors.push(`Expected object, got ${Array.isArray(data) ? 'array' : typeof data}`);
    } else {
      if (schema.properties) {
        for (const [key, propSchema] of Object.entries(schema.properties)) {
          if (key in data) {
            const propErrors = validateSchema(data[key], propSchema);
            errors.push(...propErrors.map(e => `${key}: ${e}`));
          }
        }
      }
    }
  } else if (schema.type === 'array') {
    if (!Array.isArray(data)) {
      errors.push(`Expected array, got ${typeof data}`);
    } else if (schema.items) {
      data.forEach((item, idx) => {
        const itemErrors = validateSchema(item, schema.items);
        errors.push(...itemErrors.map(e => `[${idx}]: ${e}`));
      });
    }
  } else if (schema.type === 'string') {
    if (typeof data !== 'string') {
      errors.push(`Expected string, got ${typeof data}`);
    }
  } else if (schema.type === 'number') {
    if (typeof data !== 'number') {
      errors.push(`Expected number, got ${typeof data}`);
    }
  } else if (schema.type === 'integer') {
    if (!Number.isInteger(data)) {
      errors.push(`Expected integer, got ${typeof data}`);
    }
  } else if (schema.type === 'boolean') {
    if (typeof data !== 'boolean') {
      errors.push(`Expected boolean, got ${typeof data}`);
    }
  }

  return errors;
}

// Registrar resultado do teste
function recordTest(testName, method, endpoint, statusCode, expectedStatus, requestBody, expectedSchema, responseBody, errors) {
  testResults.push({
    name: testName,
    method: method,
    endpoint: endpoint,
    statusCode: statusCode,
    expectedStatus: expectedStatus,
    requestBody: requestBody,
    expectedSchema: expectedSchema,
    responseBody: responseBody,
    errors: errors,
    passed: statusCode === expectedStatus && errors.length === 0
  });

  const status = statusCode === expectedStatus && errors.length === 0 ? '✓ PASSOU' : '✗ FALHOU';
  log(`${status} - ${testName}`);
}

// Testes
async function runTests() {
  log('Iniciando testes de validação de JSON Schema...\n');

  try {
    // ====== TESTES DE HEALTH CHECK ======
    log('--- TESTES DE HEALTH CHECK ---');
    
    let response = await makeRequest('GET', '/health');
    recordTest(
      'GET /health - 200 OK',
      'GET',
      '/health',
      response.statusCode,
      200,
      null,
      { type: 'object' },
      response.body,
      []
    );

    // ====== TESTES DE REGISTRO DE USUÁRIO ======
    log('\n--- TESTES DE REGISTRO DE USUÁRIO ---');

    response = await makeRequest('POST', '/api/users/register', {
      name: 'Usuário Teste',
      email: 'teste@example.com',
      password: 'senha123'
    });

    const userSchema = {
      type: 'object',
      properties: {
        id: { type: 'string' },
        name: { type: 'string' },
        email: { type: 'string' },
        password: { type: 'string' },
        createdAt: { type: 'string' }
      }
    };

    recordTest(
      'POST /api/users/register - 201 Created',
      'POST',
      '/api/users/register',
      response.statusCode,
      201,
      { name: 'Usuário Teste', email: 'teste@example.com', password: 'senha123' },
      userSchema,
      response.body,
      response.statusCode === 201 ? validateSchema(response.body, userSchema) : []
    );

    // Teste de registro com email duplicado
    response = await makeRequest('POST', '/api/users/register', {
      name: 'Duplicado',
      email: 'joao@example.com',
      password: 'senha123'
    });

    recordTest(
      'POST /api/users/register - 400 Bad Request (Email duplicado)',
      'POST',
      '/api/users/register',
      response.statusCode,
      400,
      { name: 'Duplicado', email: 'joao@example.com', password: 'senha123' },
      { type: 'object' },
      response.body,
      []
    );

    // ====== TESTES DE LOGIN ======
    log('\n--- TESTES DE LOGIN ---');

    response = await makeRequest('POST', '/api/users/login', {
      email: 'joao@example.com',
      password: 'senha123'
    });

    const loginSchema = {
      type: 'object',
      properties: {
        token: { type: 'string' },
        user: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            name: { type: 'string' },
            email: { type: 'string' }
          }
        }
      }
    };

    recordTest(
      'POST /api/users/login - 200 OK',
      'POST',
      '/api/users/login',
      response.statusCode,
      200,
      { email: 'joao@example.com', password: 'senha123' },
      loginSchema,
      response.body,
      response.statusCode === 200 ? validateSchema(response.body, loginSchema) : []
    );

    if (response.statusCode === 200 && response.body.token) {
      authToken = response.body.token;
      currentUserId = response.body.user.id;
    }

    // Teste de login com senha incorreta
    response = await makeRequest('POST', '/api/users/login', {
      email: 'joao@example.com',
      password: 'senhaerrada'
    });

    recordTest(
      'POST /api/users/login - 401 Unauthorized (Senha incorreta)',
      'POST',
      '/api/users/login',
      response.statusCode,
      401,
      { email: 'joao@example.com', password: 'senhaerrada' },
      { type: 'object' },
      response.body,
      []
    );

    // ====== TESTES DE LISTAGEM DE USUÁRIOS ======
    log('\n--- TESTES DE LISTAGEM DE USUÁRIOS ---');

    if (authToken) {
      response = await makeRequest('GET', '/api/users', null, {
        'Authorization': `Bearer ${authToken}`
      });

      const usersListSchema = {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            name: { type: 'string' },
            email: { type: 'string' },
            createdAt: { type: 'string' }
          }
        }
      };

      recordTest(
        'GET /api/users - 200 OK (Com autenticação)',
        'GET',
        '/api/users',
        response.statusCode,
        200,
        null,
        usersListSchema,
        response.body,
        response.statusCode === 200 ? validateSchema(response.body, usersListSchema) : []
      );
    }

    // Teste sem token
    response = await makeRequest('GET', '/api/users', null, {});

    recordTest(
      'GET /api/users - 401 Unauthorized (Sem token)',
      'GET',
      '/api/users',
      response.statusCode,
      401,
      null,
      { type: 'object' },
      response.body,
      []
    );

    // ====== TESTES DE OBTER USUÁRIO ESPECÍFICO ======
    log('\n--- TESTES DE OBTER USUÁRIO ESPECÍFICO ---');

    if (authToken) {
      response = await makeRequest('GET', `/api/users/${currentUserId}`, null, {
        'Authorization': `Bearer ${authToken}`
      });

      recordTest(
        'GET /api/users/{id} - 200 OK',
        'GET',
        `/api/users/${currentUserId}`,
        response.statusCode,
        200,
        null,
        userSchema,
        response.body,
        response.statusCode === 200 ? validateSchema(response.body, userSchema) : []
      );

      // Teste com ID inexistente
      response = await makeRequest('GET', `/api/users/user-inexistente`, null, {
        'Authorization': `Bearer ${authToken}`
      });

      recordTest(
        'GET /api/users/{id} - 404 Not Found',
        'GET',
        `/api/users/user-inexistente`,
        response.statusCode,
        404,
        null,
        { type: 'object' },
        response.body,
        []
      );
    }

    // ====== TESTES DE LISTAGEM DE PRODUTOS ======
    log('\n--- TESTES DE LISTAGEM DE PRODUTOS ---');

    response = await makeRequest('GET', '/api/products');

    const productSchema = {
      type: 'object',
      properties: {
        id: { type: 'string' },
        name: { type: 'string' },
        description: { type: 'string' },
        price: { type: 'number' },
        stock: { type: 'integer' }
      }
    };

    const productsListSchema = {
      type: 'array',
      items: productSchema
    };

    recordTest(
      'GET /api/products - 200 OK',
      'GET',
      '/api/products',
      response.statusCode,
      200,
      null,
      productsListSchema,
      response.body,
      response.statusCode === 200 ? validateSchema(response.body, productsListSchema) : []
    );

    // ====== TESTES DE OBTER PRODUTO ESPECÍFICO ======
    log('\n--- TESTES DE OBTER PRODUTO ESPECÍFICO ---');

    response = await makeRequest('GET', '/api/products/prod-001');

    recordTest(
      'GET /api/products/{id} - 200 OK',
      'GET',
      '/api/products/prod-001',
      response.statusCode,
      200,
      null,
      productSchema,
      response.body,
      response.statusCode === 200 ? validateSchema(response.body, productSchema) : []
    );

    // Teste com produto inexistente
    response = await makeRequest('GET', '/api/products/prod-inexistente');

    recordTest(
      'GET /api/products/{id} - 404 Not Found',
      'GET',
      '/api/products/prod-inexistente',
      response.statusCode,
      404,
      null,
      { type: 'object' },
      response.body,
      []
    );

    // ====== TESTES DE COMPRAS ======
    log('\n--- TESTES DE CRIAÇÃO DE COMPRA ---');

    if (authToken) {
      response = await makeRequest('POST', '/api/purchases', {
        items: [
          { productId: 'prod-001', quantity: 1, price: 2500.00 },
          { productId: 'prod-002', quantity: 2, price: 85.00 }
        ]
      }, {
        'Authorization': `Bearer ${authToken}`
      });

      const purchaseSchema = {
        type: 'object',
        properties: {
          id: { type: 'string' },
          userId: { type: 'string' },
          items: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                productId: { type: 'string' },
                quantity: { type: 'integer' },
                price: { type: 'number' }
              }
            }
          },
          totalPrice: { type: 'number' },
          status: { type: 'string' },
          createdAt: { type: 'string' }
        }
      };

      recordTest(
        'POST /api/purchases - 201 Created',
        'POST',
        '/api/purchases',
        response.statusCode,
        201,
        { items: [{ productId: 'prod-001', quantity: 1, price: 2500.00 }, { productId: 'prod-002', quantity: 2, price: 85.00 }] },
        purchaseSchema,
        response.body,
        response.statusCode === 201 ? validateSchema(response.body, purchaseSchema) : []
      );

      let purchaseId = '';
      if (response.statusCode === 201 && response.body.id) {
        purchaseId = response.body.id;
      }

      // Teste com estoque insuficiente
      response = await makeRequest('POST', '/api/purchases', {
        items: [
          { productId: 'prod-001', quantity: 100, price: 2500.00 }
        ]
      }, {
        'Authorization': `Bearer ${authToken}`
      });

      recordTest(
        'POST /api/purchases - 400 Bad Request (Estoque insuficiente)',
        'POST',
        '/api/purchases',
        response.statusCode,
        400,
        { items: [{ productId: 'prod-001', quantity: 100, price: 2500.00 }] },
        { type: 'object' },
        response.body,
        []
      );

      // ====== TESTES DE LISTAGEM DE COMPRAS DO USUÁRIO ======
      log('\n--- TESTES DE LISTAGEM DE COMPRAS DO USUÁRIO ---');

      response = await makeRequest('GET', '/api/purchases', null, {
        'Authorization': `Bearer ${authToken}`
      });

      const purchasesListSchema = {
        type: 'array',
        items: purchaseSchema
      };

      recordTest(
        'GET /api/purchases - 200 OK',
        'GET',
        '/api/purchases',
        response.statusCode,
        200,
        null,
        purchasesListSchema,
        response.body,
        response.statusCode === 200 ? validateSchema(response.body, purchasesListSchema) : []
      );

      // ====== TESTES DE OBTER COMPRA ESPECÍFICA ======
      log('\n--- TESTES DE OBTER COMPRA ESPECÍFICA ---');

      if (purchaseId) {
        response = await makeRequest('GET', `/api/purchases/${purchaseId}`, null, {
          'Authorization': `Bearer ${authToken}`
        });

        recordTest(
          'GET /api/purchases/{id} - 200 OK',
          'GET',
          `/api/purchases/${purchaseId}`,
          response.statusCode,
          200,
          null,
          purchaseSchema,
          response.body,
          response.statusCode === 200 ? validateSchema(response.body, purchaseSchema) : []
        );
      }

      // Teste com compra inexistente
      response = await makeRequest('GET', '/api/purchases/purchase-inexistente', null, {
        'Authorization': `Bearer ${authToken}`
      });

      recordTest(
        'GET /api/purchases/{id} - 404 Not Found',
        'GET',
        '/api/purchases/purchase-inexistente',
        response.statusCode,
        404,
        null,
        { type: 'object' },
        response.body,
        []
      );

      // Teste tentando acessar compra de outro usuário
      // Primeiro fazer login com outro usuário
      let otherToken = '';
      response = await makeRequest('POST', '/api/users/login', {
        email: 'maria@example.com',
        password: 'senha456'
      });

      if (response.statusCode === 200) {
        otherToken = response.body.token;

        // Tentar acessar compra de outro usuário
        response = await makeRequest('GET', '/api/purchases/purchase-001', null, {
          'Authorization': `Bearer ${otherToken}`
        });

        recordTest(
          'GET /api/purchases/{id} - 403 Forbidden (Compra de outro usuário)',
          'GET',
          '/api/purchases/purchase-001',
          response.statusCode,
          403,
          null,
          { type: 'object' },
          response.body,
          []
        );
      }
    }

    // ====== TESTES SEM AUTENTICAÇÃO ======
    log('\n--- TESTES DE FALTA DE AUTENTICAÇÃO ---');

    response = await makeRequest('POST', '/api/purchases', {
      items: [
        { productId: 'prod-001', quantity: 1, price: 2500.00 }
      ]
    });

    recordTest(
      'POST /api/purchases - 401 Unauthorized (Sem token)',
      'POST',
      '/api/purchases',
      response.statusCode,
      401,
      { items: [{ productId: 'prod-001', quantity: 1, price: 2500.00 }] },
      { type: 'object' },
      response.body,
      []
    );

    response = await makeRequest('GET', '/api/purchases');

    recordTest(
      'GET /api/purchases - 401 Unauthorized (Sem token)',
      'GET',
      '/api/purchases',
      response.statusCode,
      401,
      null,
      { type: 'object' },
      response.body,
      []
    );

  } catch (error) {
    log(`ERRO: ${error.message}`);
  }

  // Gerar relatório
  generateReport();
}

// Gerar relatório
function generateReport() {
  log('\n=== GERANDO RELATÓRIO ===');

  const totalTests = testResults.length;
  const passedTests = testResults.filter(t => t.passed).length;
  const failedTests = testResults.filter(t => !t.passed).length;
  const passPercentage = ((passedTests / totalTests) * 100).toFixed(2);

  let markdown = `# Relatório de Testes - Validação de JSON Schema da API de Compras\n\n`;
  markdown += `**Data**: ${new Date().toLocaleString()}\n\n`;
  markdown += `## Resumo Executivo\n\n`;
  markdown += `- **Total de Testes**: ${totalTests}\n`;
  markdown += `- **Testes Passados**: ${passedTests} ✓\n`;
  markdown += `- **Testes Falhados**: ${failedTests} ✗\n`;
  markdown += `- **Taxa de Sucesso**: ${passPercentage}%\n\n`;

  markdown += `---\n\n`;

  // Detalhes de cada teste
  testResults.forEach((test, index) => {
    markdown += `## Teste ${index + 1}: ${test.name}\n\n`;
    markdown += `### Informações do Teste\n`;
    markdown += `- **Status**: ${test.passed ? '✓ PASSOU' : '✗ FALHOU'}\n`;
    markdown += `- **Método HTTP**: \`${test.method}\`\n`;
    markdown += `- **Endpoint**: \`${test.endpoint}\`\n`;
    markdown += `- **Status Code Esperado**: ${test.expectedStatus}\n`;
    markdown += `- **Status Code Obtido**: ${test.statusCode}\n\n`;

    markdown += `### Requisição\n`;
    if (test.requestBody) {
      markdown += `\`\`\`json\n${JSON.stringify(test.requestBody, null, 2)}\n\`\`\`\n\n`;
    } else {
      markdown += `Nenhum corpo de requisição\n\n`;
    }

    markdown += `### JSON Schema Esperado\n`;
    markdown += `\`\`\`json\n${JSON.stringify(test.expectedSchema, null, 2)}\n\`\`\`\n\n`;

    markdown += `### Resposta Obtida\n`;
    markdown += `\`\`\`json\n${JSON.stringify(test.responseBody, null, 2)}\n\`\`\`\n\n`;

    if (test.errors.length > 0) {
      markdown += `### Erros de Validação\n`;
      test.errors.forEach(error => {
        markdown += `- ${error}\n`;
      });
      markdown += `\n`;
    } else if (test.statusCode === test.expectedStatus) {
      markdown += `### Resultado\n✓ Resposta está em conformidade com o JSON Schema esperado\n\n`;
    }

    markdown += `---\n\n`;
  });

  // Análise de Falhas
  const failedTestsData = testResults.filter(t => !t.passed);
  if (failedTestsData.length > 0) {
    markdown += `## Análise de Falhas\n\n`;
    failedTestsData.forEach(test => {
      markdown += `### ${test.name}\n`;
      markdown += `- **Esperado**: Status ${test.expectedStatus}\n`;
      markdown += `- **Obtido**: Status ${test.statusCode}\n`;
      if (test.errors.length > 0) {
        markdown += `- **Erros de Schema**:\n`;
        test.errors.forEach(error => {
          markdown += `  - ${error}\n`;
        });
      }
      markdown += `\n`;
    });
  }

  markdown += `## Conclusão\n\n`;
  if (failedTests === 0) {
    markdown += `✓ **TODOS OS TESTES PASSARAM COM SUCESSO!**\n`;
    markdown += `A API está em conformidade total com o JSON Schema definido no Swagger.\n`;
  } else {
    markdown += `✗ **ALGUNS TESTES FALHARAM**\n`;
    markdown += `${failedTests} teste(s) não estão em conformidade com o JSON Schema esperado.\n`;
    markdown += `Favor revisar os detalhes acima e corrigir os problemas identificados.\n`;
  }

  markdown += `\n---\n`;
  markdown += `*Relatório gerado automaticamente em ${new Date().toLocaleString()}*\n`;

  // Salvar relatório
  fs.writeFileSync(TESTS_LOG_FILE, markdown, 'utf-8');
  log(`\nRelatório salvo em: ${TESTS_LOG_FILE}`);
  console.log('\n' + markdown);
}

// Executar testes
runTests().catch(err => {
  log(`ERRO FATAL: ${err.message}`);
  process.exit(1);
});
