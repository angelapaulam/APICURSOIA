# 📋 Guia Completo: Testes Automatizados da API de Compras

## 🎯 Objetivo

Transformar os testes de validação JSON Schema executados manualmente em uma **suite de testes automatizados profissional** usando:
- **Mocha**: Framework de testes
- **Chai**: Biblioteca de asserções
- **Axios**: Cliente HTTP para requisições
- **Mochawesome**: Geração de relatórios HTML

---

## ✅ Status: CONCLUÍDO

**16 testes implementados e 100% passando** ✅

### Resultados Finais
```
  API de Compras - Testes Automatizados
  
  POST /api/purchases - Criar Compra
    ✓ CT01: Deve criar uma compra com itens válidos (Status 201)
    ✓ CT02: Deve retornar 400 ao tentar criar compra com estoque insuficiente
    ✓ CT03: Deve retornar 401 ao criar compra sem autenticação
    ✓ CT10: Deve criar compra com um único item (Status 201)
  
  GET /api/purchases - Listar Compras
    ✓ CT04: Deve listar compras do usuário autenticado (Status 200)
    ✓ CT05: Deve retornar 401 ao listar compras sem autenticação
  
  GET /api/purchases/{id} - Obter Compra Específica
    ✓ CT06: Deve obter compra específica do usuário (Status 200)
    ✓ CT07: Deve retornar 404 ao obter compra inexistente
    ✓ CT08: Deve retornar 403 ao acessar compra de outro usuário
    ✓ CT09: Deve retornar 401 ao obter compra sem autenticação
  
  Validações de Dados e Schema
    ✓ Deve validar que resposta de criação de compra contém todos os campos obrigatórios
    ✓ Deve validar cálculo de totalPrice em novas compras
    ✓ Deve validar que items é um array não vazio
  
  Conformidade com JSON Schema do Swagger
    ✓ Deve retornar resposta conforme schema de criação (201)
    ✓ Deve retornar resposta conforme schema de erro (400)
    ✓ Deve retornar resposta conforme schema de listagem (200)

  16 passing (148ms)
```

---

## 📁 Estrutura de Arquivos Criados

```
test/
├── compras/
│   └── compras.test.js          # Suite principal com 16 testes
├── fixtures/
│   └── dados-teste.json         # Dados de teste (usuários, produtos, compras)
├── helpers/
│   ├── auth.js                  # Helper de autenticação (login, tokens)
│   └── requisicoes.js           # Helper de requisições HTTP (GET, POST, PUT, DELETE)
├── relatorios/
│   ├── relatorio.html           # Relatório interativo Mochawesome ✨
│   └── relatorio.json           # Dados brutos do relatório

.env                             # Variáveis de ambiente (credenciais, URLs, timeouts)
.mocharc.json                    # Configuração padrão do Mocha
package.json                     # Scripts npm e dependências
```

---

## 🚀 Como Usar

### 1️⃣ Executar Todos os Testes

```bash
npm test
```

**Saída esperada:**
```
  16 passing (148ms)
```

### 2️⃣ Executar Testes de um Módulo Específico

```bash
npm run test:compras
```

### 3️⃣ Gerar Relatório HTML

```bash
npm run test:report
```

**Resultado:** Relatório interativo em `test/relatorios/relatorio.html`

### 4️⃣ Gerar Relatório do Módulo de Compras

```bash
npm run test:report:compras
```

---

## 🔧 Configuração do Ambiente

### Arquivo `.env`

```env
# URLs da API
API_BASE_URL=http://localhost:3000

# Credenciais de Teste
TEST_USER_JOAO_EMAIL=joao@email.com
TEST_USER_JOAO_PASSWORD=joao123

TEST_USER_MARIA_EMAIL=maria@email.com
TEST_USER_MARIA_PASSWORD=maria123

TEST_USER_PEDRO_EMAIL=pedro@email.com
TEST_USER_PEDRO_PASSWORD=pedro123

# Configurações de Teste
TEST_TIMEOUT=10000
TEST_RETRY_ATTEMPTS=3
```

**⚠️ IMPORTANTE:** Adicione `.env` ao `.gitignore` para evitar expor credenciais!

---

## 📊 Arquivos de Dados de Teste

### `test/fixtures/dados-teste.json`

```json
{
  "usuarios": [
    {"id": "user_123", "nome": "João", "email": "joao@email.com"},
    {"id": "user_456", "nome": "Maria", "email": "maria@email.com"},
    {"id": "user_789", "nome": "Pedro", "email": "pedro@email.com"}
  ],
  "produtos": [
    {"id": "prod_001", "nome": "Notebook", "preco": 2500},
    {"id": "prod_002", "nome": "Mouse", "preco": 50}
  ],
  "compras": [
    {
      "items": [{"productId": "prod_001", "quantity": 1, "price": 2500}],
      "totalPrice": 2500
    }
  ]
}
```

---

## 🔐 Helpers Reutilizáveis

### 1. **Helper de Autenticação** (`test/helpers/auth.js`)

```javascript
// Fazer login de um usuário
const response = await fazerLogin('joao@email.com', 'joao123');
const token = response.data.token;

// Obter headers com token autenticado
const headers = obterHeadersAutenticados(token);

// Shortcuts para login dos usuários de teste
const tokenJoao = await fazerLoginJoao();
const tokenMaria = await fazerLoginMaria();
const tokenPedro = await fazerLoginPedro();
```

### 2. **Helper de Requisições HTTP** (`test/helpers/requisicoes.js`)

```javascript
// GET
const resposta = await fazerRequisicaoGet('/api/purchases', headers);

// POST
const resposta = await fazerRequisicaoPost('/api/purchases', payload, headers);

// PUT
const resposta = await fazerRequisicaoPut('/api/purchases/123', payload, headers);

// DELETE
const resposta = await fazerRequisicaoDelete('/api/purchases/123', headers);
```

---

## 📝 Escrevendo Novos Testes

### Estrutura Básica

```javascript
const { expect } = require('chai');
const { 
  fazerRequisicaoGet, 
  fazerRequisicaoPost 
} = require('../helpers/requisicoes');
const { obterHeadersAutenticados } = require('../helpers/auth');
const dados = require('../fixtures/dados-teste.json');

describe('Meu Novo Módulo', () => {
  let token;

  before(async () => {
    // Setup: executado uma vez antes de todos os testes
    token = await fazerLogin('usuario@email.com', 'senha123');
  });

  it('Deve validar algo importante', async () => {
    // Arrange
    const payload = { /* ... */ };
    const headers = obterHeadersAutenticados(token);

    // Act
    const resposta = await fazerRequisicaoPost('/api/endpoint', payload, headers);

    // Assert
    expect(resposta.status).to.equal(201);
    expect(resposta.data).to.have.property('id');
  });

  after(async () => {
    // Teardown: executado uma vez após todos os testes
    // Limpar dados se necessário
  });
});
```

---

## 🧪 Padrões de Teste Implementados

### 1. **Testes Funcionais (CT01-CT10)**
Validam que a API funciona conforme esperado

- ✅ Criar compra com dados válidos
- ✅ Falhar com estoque insuficiente
- ✅ Rejeitar requisições sem autenticação
- ✅ Listar compras do usuário

### 2. **Testes de Autenticação e Autorização**
Validam controle de acesso

- ✅ 401: Sem token JWT
- ✅ 403: Acesso a recursos de outro usuário
- ✅ 404: Recurso não encontrado

### 3. **Testes de Validação de Dados**
Validam tipos de dados e cálculos

- ✅ Tipos de dados corretos (string, number, array)
- ✅ Cálculo correto de `totalPrice`
- ✅ Arrays não vazios

### 4. **Testes de Conformidade com Schema**
Validam estrutura de resposta conforme Swagger

- ✅ Schema de criação (POST 201)
- ✅ Schema de erro (POST 400)
- ✅ Schema de listagem (GET 200)

---

## 📈 Melhorias Futuras

### Próximas Fases

**Fase 2: Expandir Cobertura de Testes**
- [ ] Testes para módulo de **Usuários**
- [ ] Testes para módulo de **Produtos**
- [ ] Testes de integração entre módulos

**Fase 3: Testes Avançados**
- [ ] Testes de performance (carga)
- [ ] Testes de segurança (SQL injection, XSS)
- [ ] Testes de concorrência

**Fase 4: Integração Contínua**
- [ ] Executar testes automaticamente em cada commit (Git Hooks)
- [ ] Pipeline CI/CD (GitHub Actions, Jenkins)
- [ ] Cobertura de código (nyc/Istanbul)
- [ ] Relatório de tendências (histórico de testes)

---

## 🛠️ Troubleshooting

### Problema: Testes falhando com "ECONNREFUSED"

**Causa:** API não está rodando

**Solução:**
```bash
# Terminal 1: Iniciar a API
npm run dev

# Terminal 2: Executar testes
npm test
```

### Problema: Testes falhando com "401 Unauthorized"

**Causa:** Credenciais em `.env` não correspondem aos usuários no banco

**Solução:**
1. Verifique se os usuários estão criados no banco de dados
2. Atualize `.env` com credenciais corretas
3. Reinicie os testes

### Problema: "Timeout: Timed out after 10000ms"

**Causa:** API respondendo lentamente

**Solução:**
1. Aumente `TEST_TIMEOUT` em `.env`
2. Verifique saúde da API: `curl http://localhost:3000`
3. Reinicie a API

---

## 📖 Referências

### Documentação das Bibliotecas
- **Mocha**: https://mochajs.org/
- **Chai**: https://www.chaijs.com/
- **Axios**: https://axios-http.com/
- **Mochawesome**: https://adamgruber.github.io/mochawesome/

### Boas Práticas
- ✅ Testes isolados (cada teste é independente)
- ✅ Dados externos (fixtures em JSON)
- ✅ Helpers reutilizáveis (DRY principle)
- ✅ Variáveis de ambiente (segurança)
- ✅ Relatórios automáticos (Mochawesome)
- ✅ Integração com npm (npm test)

---

## 🎓 Conceitos-Chave Aprendidos

### Padrão AAA (Arrange-Act-Assert)
```javascript
// Arrange: preparar dados
const payload = { items: [...] };

// Act: executar ação
const resposta = await fazerRequisicaoPost('/api/purchases', payload, headers);

// Assert: verificar resultado
expect(resposta.status).to.equal(201);
```

### Hooks do Mocha
- `before()`: executado uma vez antes de todos os testes
- `beforeEach()`: executado antes de cada teste
- `afterEach()`: executado após cada teste
- `after()`: executado uma vez após todos os testes

### Asserções do Chai
```javascript
expect(value).to.equal(expected);           // igualdade estrita
expect(value).to.be.a('type');             // verificar tipo
expect(value).to.be.an('array');           // verificar array
expect(array).to.include(item);            // verificar inclusão
expect(object).to.have.property('key');    // verificar propriedade
expect(object).to.have.all.keys([...]);    // verificar todas as chaves
```

---

## 🎉 Conclusão

A suite de testes automatizados da API de Compras está **100% funcional** e pronta para:
- ✅ Validar mudanças no código
- ✅ Prevenir regressões
- ✅ Documentar comportamento esperado
- ✅ Facilitar CI/CD
- ✅ Escalar para outros módulos

**Próximo passo:** Adicionar testes para outros módulos (Usuários, Produtos) seguindo o mesmo padrão! 🚀
