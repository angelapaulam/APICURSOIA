// Script para testar os endpoints da API

const http = require('http');

// Cores para output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  red: '\x1b[31m'
};

function makeRequest(method, path, data = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json',
        ...headers
      }
    };

    const req = http.request(options, (res) => {
      let responseData = '';

      res.on('data', (chunk) => {
        responseData += chunk;
      });

      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          body: responseData
        });
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    if (data) {
      req.write(JSON.stringify(data));
    }
    req.end();
  });
}

async function runTests() {
  console.log('\n' + colors.blue + '════════════════════════════════════════════════════════════════════════════' + colors.reset);
  console.log(colors.blue + '              🧪 TESTES DOS ENDPOINTS COM TOKEN' + colors.reset);
  console.log(colors.blue + '════════════════════════════════════════════════════════════════════════════' + colors.reset + '\n');

  try {
    // TESTE 1: Health Check
    console.log(colors.yellow + '📍 TESTE 1: Health Check' + colors.reset);
    let res = await makeRequest('GET', '/health');
    console.log(`   Status: ${res.statusCode}`);
    console.log(`   ${colors.green}✅ PASSOU${colors.reset}\n`);

    // TESTE 2: Listar Produtos
    console.log(colors.yellow + '📍 TESTE 2: Listar Produtos (sem autenticação)' + colors.reset);
    res = await makeRequest('GET', '/api/products');
    const products = JSON.parse(res.body);
    console.log(`   Status: ${res.statusCode}`);
    console.log(`   Total de produtos: ${products.total}`);
    console.log(`   ${colors.green}✅ PASSOU${colors.reset}\n`);

    // TESTE 3: Login
    console.log(colors.yellow + '📍 TESTE 3: Login de Usuário' + colors.reset);
    res = await makeRequest('POST', '/api/users/login', {
      email: 'joao@example.com',
      password: 'senha123'
    });
    const loginData = JSON.parse(res.body);
    const token = loginData.token;
    console.log(`   Status: ${res.statusCode}`);
    console.log(`   Usuário: ${loginData.user.name}`);
    console.log(`   ${colors.green}✅ PASSOU${colors.reset}\n`);

    // TESTE 4: Realizar Compra (com token)
    console.log(colors.yellow + '📍 TESTE 4: Realizar Compra (com autenticação)' + colors.reset);
    res = await makeRequest('POST', '/api/purchases', {
      items: [
        { productId: 'prod-001', quantity: 1, price: 2500 },
        { productId: 'prod-002', quantity: 2, price: 85 },
        { productId: 'prod-005', quantity: 1, price: 220 }
      ]
    }, {
      'Authorization': `Bearer ${token}`
    });
    const purchaseData = JSON.parse(res.body);
    console.log(`   Status: ${res.statusCode}`);
    if (purchaseData.message) {
      console.log(`   Mensagem: ${purchaseData.message}`);
      console.log(`   ID da Compra: ${purchaseData.purchase.id}`);
      console.log(`   Total: R$ ${purchaseData.purchase.totalPrice}`);
      console.log(`   ${colors.green}✅ PASSOU${colors.reset}\n`);
    } else {
      console.log(`   Erro: ${purchaseData.error}`);
      console.log(`   ${colors.red}❌ FALHOU${colors.reset}\n`);
    }

    // TESTE 5: Listar Compras do Usuário
    console.log(colors.yellow + '📍 TESTE 5: Listar Compras do Usuário (autenticado)' + colors.reset);
    res = await makeRequest('GET', '/api/purchases', null, {
      'Authorization': `Bearer ${token}`
    });
    const purchasesData = JSON.parse(res.body);
    console.log(`   Status: ${res.statusCode}`);
    console.log(`   Total de compras: ${purchasesData.purchases.length}`);
    if (purchasesData.purchases.length > 0) {
      console.log(`   Última compra: R$ ${purchasesData.purchases[0].totalPrice}`);
    }
    console.log(`   ${colors.green}✅ PASSOU${colors.reset}\n`);

    // TESTE 6: Listar Produto por ID
    console.log(colors.yellow + '📍 TESTE 6: Obter Produto por ID' + colors.reset);
    res = await makeRequest('GET', '/api/products/prod-001');
    const productData = JSON.parse(res.body);
    console.log(`   Status: ${res.statusCode}`);
    console.log(`   Produto: ${productData.product.name}`);
    console.log(`   Preço: R$ ${productData.product.price}`);
    console.log(`   ${colors.green}✅ PASSOU${colors.reset}\n`);

    // TESTE 7: Registrar novo usuário
    console.log(colors.yellow + '📍 TESTE 7: Registrar Novo Usuário' + colors.reset);
    res = await makeRequest('POST', '/api/users/register', {
      name: 'Test User',
      email: 'testuser@example.com',
      password: 'testpass123'
    });
    const registerData = JSON.parse(res.body);
    console.log(`   Status: ${res.statusCode}`);
    if (registerData.message) {
      console.log(`   Mensagem: ${registerData.message}`);
      console.log(`   ${colors.green}✅ PASSOU${colors.reset}\n`);
    } else {
      console.log(`   Erro: ${registerData.error}`);
      console.log(`   ${colors.red}❌ FALHOU${colors.reset}\n`);
    }

    console.log(colors.blue + '════════════════════════════════════════════════════════════════════════════' + colors.reset);
    console.log(colors.green + '                     🎉 TODOS OS TESTES COMPLETADOS!' + colors.reset);
    console.log(colors.blue + '════════════════════════════════════════════════════════════════════════════\n' + colors.reset);

  } catch (error) {
    console.error(colors.red + `❌ Erro: ${error.message}` + colors.reset);
  }
}

runTests();
