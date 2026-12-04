# Guia de Execução dos Testes de Validação JSON Schema

## 📋 Pré-requisitos

- Node.js instalado (v14 ou superior)
- npm ou yarn disponível
- Acesso ao terminal/CMD
- Projeto com dependências instaladas (`npm install`)

## 🚀 Como Executar os Testes

### Passo 1: Iniciar o Servidor da API

Abra um terminal na pasta raiz do projeto:

```bash
cd "D:\Curso API IA\APICURSOIA"
npm start
```

**Esperado:** A mensagem:
```
[Server] Servidor iniciado na porta 3000
```

A API estará disponível em: http://localhost:3000

### Passo 2: Executar o Script de Testes

Abra outro terminal na pasta raiz do projeto:

```bash
cd "D:\Curso API IA\APICURSOIA"
node test_json_schema_validation.js
```

**Tempo estimado:** 2-5 segundos

### Passo 3: Verificar os Resultados

Após a execução, você verá:

1. **No Console:**
   - Logs de cada teste executado
   - Resumo com total de testes, passados e falhados

2. **Arquivos Gerados:**
   - `tests_report.md` - Relatório detalhado completo

---

## 📊 Arquivos de Relatório

### 1. tests_report.md
**Conteúdo:** Relatório técnico completo
**Uso:** Revisão técnica detalhada
**Localização:** `D:\Curso API IA\APICURSOIA\tests_report.md`

### 2. RELATORIO_TESTES_API_COMPRAS.md
**Conteúdo:** Foco específico na API de Compras
**Uso:** Análise da API de Compras
**Localização:** `D:\Curso API IA\APICURSOIA\RELATORIO_TESTES_API_COMPRAS.md`

### 3. RESUMO_TESTES_EXECUTIVOS.md
**Conteúdo:** Resumo executivo para lideranças
**Uso:** Visão geral e recomendações
**Localização:** `D:\Curso API IA\APICURSOIA\RESUMO_TESTES_EXECUTIVOS.md`

---

## 🔍 Interpretando os Resultados

### Resultado Esperado

```
✓ PASSOU - GET /health - 200 OK
✓ PASSOU - POST /api/users/register - 201 Created
✓ PASSOU - POST /api/users/login - 200 OK
✓ PASSOU - GET /api/users/{id} - 200 OK
✓ PASSOU - GET /api/products/{id} - 200 OK
✓ PASSOU - POST /api/purchases - 201 Created
✓ PASSOU - GET /api/purchases/{id} - 200 OK
✓ PASSOU - GET /api/purchases/{id} - 403 Forbidden
...
```

### Resultado com Falhas

```
✗ FALHOU - GET /api/users - 200 OK (Com autenticação)
  Erro: Expected array, got object
```

Significa que a resposta não corresponde ao JSON Schema esperado.

---

## 🧪 Estrutura dos Testes

### Operações Testadas por Categoria

#### Health Check
- [x] GET /health

#### Usuários
- [x] POST /api/users/register (201)
- [x] POST /api/users/register (400 - email duplicado)
- [x] POST /api/users/login (200)
- [x] POST /api/users/login (401 - senha incorreta)
- [x] GET /api/users (200 - com autenticação)
- [x] GET /api/users (401 - sem autenticação)
- [x] GET /api/users/{id} (200)
- [x] GET /api/users/{id} (404)

#### Produtos
- [x] GET /api/products (200)
- [x] GET /api/products/{id} (200)
- [x] GET /api/products/{id} (404)

#### Compras
- [x] POST /api/purchases (201)
- [x] POST /api/purchases (400 - estoque insuficiente)
- [x] GET /api/purchases (200)
- [x] GET /api/purchases/{id} (200)
- [x] GET /api/purchases/{id} (404)
- [x] GET /api/purchases/{id} (403 - acesso negado)
- [x] POST /api/purchases (401 - sem autenticação)
- [x] GET /api/purchases (401 - sem autenticação)

**Total:** 19 casos de teste

---

## 🛠️ Personalizando os Testes

### Modificar URL da API

Abra o arquivo `test_json_schema_validation.js` e altere:

```javascript
const API_URL = 'http://localhost:3000';  // Mudar aqui
```

Exemplo para ambiente remoto:
```javascript
const API_URL = 'https://api.seudominio.com';
```

### Modificar Dados de Teste

No mesmo arquivo, procure por `testUsers` e `testProducts`:

```javascript
const testUsers = [
  { email: 'joao@example.com', password: 'senha123' },
  { email: 'maria@example.com', password: 'senha456' },
  // Adicione novos usuários aqui
];
```

### Adicionar Novos Testes

Adicione uma nova função no arquivo:

```javascript
// Novo teste
response = await makeRequest('GET', '/novo-endpoint', null, {
  'Authorization': `Bearer ${authToken}`
});

recordTest(
  'GET /novo-endpoint - 200 OK',
  'GET',
  '/novo-endpoint',
  response.statusCode,
  200,
  null,
  { type: 'object' },
  response.body,
  response.statusCode === 200 ? validateSchema(response.body, { type: 'object' }) : []
);
```

---

## 📈 Monitoramento Contínuo

### Executar Testes Automaticamente

Crie um arquivo `run_tests.bat` na pasta raiz:

```batch
@echo off
echo Iniciando servidor...
start npm start

timeout /t 5

echo Executando testes...
node test_json_schema_validation.js

echo Testes concluídos!
pause
```

Execução: Duplo-clique em `run_tests.bat`

### Integração com CI/CD

Para integrar com GitHub Actions, crie `.github/workflows/test.yml`:

```yaml
name: JSON Schema Validation Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '14'
      - run: npm install
      - run: npm start &
      - run: sleep 5
      - run: node test_json_schema_validation.js
```

---

## 🐛 Troubleshooting

### Erro: "ECONNREFUSED"
**Causa:** A API não está rodando
**Solução:** Execute `npm start` em outro terminal

### Erro: "Token não fornecido"
**Causa:** Autenticação falhou
**Solução:** Verifique as credenciais de teste

### Erro: "Estoque insuficiente"
**Causa:** Produtos com estoque baixo
**Solução:** Reinicie o servidor para resetar os dados (banco em memória)

### Erro: "EACCES" ou "Permission Denied"
**Causa:** Permissão negada no sistema
**Solução:** Execute como administrador ou verifique permissões de pasta

---

## 📝 Relatório de Exemplo

Quando os testes são executados com sucesso:

```
[2026-12-03T23:34:53.329Z] Iniciando testes de validação de JSON Schema...

[2026-12-03T23:34:53.332Z] --- TESTES DE HEALTH CHECK ---
[2026-12-03T23:34:53.379Z] ✓ PASSOU - GET /health - 200 OK

[2026-12-03T23:34:53.379Z] --- TESTES DE REGISTRO DE USUÁRIO ---
[2026-12-03T23:34:53.482Z] ✓ PASSOU - POST /api/users/register - 201 Created
[2026-12-03T23:34:53.485Z] ✓ PASSOU - POST /api/users/register - 400 Bad Request (Email duplicado)

...

[2026-12-03T23:34:53.528Z] === GERANDO RELATÓRIO ===
[2026-12-03T23:34:53.562Z] Relatório salvo em: D:\Curso API IA\APICURSOIA\tests_report.md
```

---

## 📚 Documentação de Referência

### JSON Schema Esperado (do Swagger)

**Purchase Schema:**
```json
{
  "type": "object",
  "properties": {
    "id": { "type": "string" },
    "userId": { "type": "string" },
    "items": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "productId": { "type": "string" },
          "quantity": { "type": "integer" },
          "price": { "type": "number" }
        }
      }
    },
    "totalPrice": { "type": "number" },
    "status": { "type": "string", "enum": ["pending", "completed"] },
    "createdAt": { "type": "string", "format": "date-time" }
  }
}
```

---

## 🎯 Métricas de Sucesso

A execução é considerada bem-sucedida quando:

✅ Total de Testes ≥ 19  
✅ Taxa de Sucesso ≥ 80%  
✅ Sem erros críticos de conexão  
✅ Relatório gerado sem exceções  

---

## 💬 Suporte e Contato

Para dúvidas ou problemas:
1. Verifique este guia
2. Consulte o arquivo `RELATORIO_TESTES_API_COMPRAS.md`
3. Revise o console de erros
4. Contate a equipe de QA

---

## 📋 Checklist Pré-Execução

- [ ] Node.js instalado (versão 14+)
- [ ] npm install executado
- [ ] Pasta do projeto acessível
- [ ] Porta 3000 disponível
- [ ] Dados de teste corretos
- [ ] Arquivo test_json_schema_validation.js presente

---

**Última Atualização:** 03/12/2026  
**Versão do Guia:** 1.0  
**Status:** Pronto para Uso ✓
