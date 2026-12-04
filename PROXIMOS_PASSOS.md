# 🚀 Próximos Passos: Expandindo Testes Automatizados

## ✅ Concluído

- ✅ Suite de testes do módulo **Compras** (16 testes, 100% passando)
- ✅ Helpers reutilizáveis (autenticação e requisições HTTP)
- ✅ Fixtures com dados de teste em JSON
- ✅ Variáveis de ambiente (.env)
- ✅ Scripts npm (test, test:compras, test:report)
- ✅ Relatório interativo Mochawesome (HTML)
- ✅ Configuração .mocharc.json

---

## 📋 Fases Futuras

### 🟢 Fase 1: Expandir Cobertura (IMEDIATO)

**Objetivo:** Adicionar testes para outros módulos seguindo o mesmo padrão

#### 1.1 Testes do Módulo de Usuários
- [ ] Criar `test/usuarios/usuarios.test.js`
- [ ] Testes: Criar, Listar, Atualizar, Deletar usuários
- [ ] Validar autenticação (login/logout)
- [ ] Testar recuperação de senha

#### 1.2 Testes do Módulo de Produtos
- [ ] Criar `test/produtos/produtos.test.js`
- [ ] Testes: Criar, Listar, Atualizar, Deletar produtos
- [ ] Validar validações de estoque
- [ ] Testar filtros e paginação

#### 1.3 Testes de Integração
- [ ] Criar `test/integracao/integracao.test.js`
- [ ] Fluxo completo: Usuário → Produto → Compra
- [ ] Validar relacionamentos entre módulos

### 🟡 Fase 2: Testes Avançados

#### 2.1 Testes de Performance
```bash
npm run test:performance
```
- [ ] Medir tempo de resposta
- [ ] Testar carga (múltiplas requisições simultâneas)
- [ ] Identificar gargalos

#### 2.2 Testes de Segurança
- [ ] SQL Injection
- [ ] XSS (Cross-Site Scripting)
- [ ] CSRF (Cross-Site Request Forgery)
- [ ] Validar rate limiting

#### 2.3 Cobertura de Código
```bash
npm run test:coverage
```
- [ ] Instalar `nyc` (código coverage)
- [ ] Gerar relatório de cobertura
- [ ] Meta: 80%+ de cobertura

### 🔴 Fase 3: CI/CD e Automação

#### 3.1 Git Hooks (Pre-commit)
```bash
npm run setup:hooks
```
- [ ] Instalar `husky`
- [ ] Executar testes antes de commit
- [ ] Bloquear commit se testes falharem

#### 3.2 GitHub Actions
```yaml
# .github/workflows/test.yml
name: Testes Automatizados
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Instalar dependências
        run: npm install
      - name: Executar testes
        run: npm test
      - name: Gerar relatório
        run: npm run test:report
      - name: Upload relatório
        uses: actions/upload-artifact@v2
```

#### 3.3 Cobertura de Código (Codecov)
- [ ] Integrar codecov.io
- [ ] Exigir cobertura mínima em PRs
- [ ] Histórico de cobertura

---

## 📂 Estrutura Final Esperada

```
test/
├── compras/
│   └── compras.test.js              ✅ CONCLUÍDO
├── usuarios/
│   └── usuarios.test.js             🟢 PRÓXIMO
├── produtos/
│   └── produtos.test.js             🟢 PRÓXIMO
├── integracao/
│   └── integracao.test.js           🟡 FUTURO
├── performance/
│   └── performance.test.js          🟡 FUTURO
├── seguranca/
│   └── seguranca.test.js            🟡 FUTURO
├── fixtures/
│   ├── dados-teste.json             ✅ CONCLUÍDO
│   ├── usuarios-fixtures.json       🟢 PRÓXIMO
│   ├── produtos-fixtures.json       🟢 PRÓXIMO
│   └── integracao-fixtures.json     🟡 FUTURO
├── helpers/
│   ├── auth.js                      ✅ CONCLUÍDO
│   ├── requisicoes.js               ✅ CONCLUÍDO
│   ├── performance.js               🟡 FUTURO
│   └── validadores.js               🟡 FUTURO
└── relatorios/
    ├── relatorio.html               ✅ CONCLUÍDO
    └── coverage/                    🟡 FUTURO

.env                                 ✅ CONCLUÍDO
.mocharc.json                        ✅ CONCLUÍDO
.github/
└── workflows/
    └── test.yml                     🟡 FUTURO
package.json                         ✅ CONCLUÍDO
```

---

## 🎯 Checklist para Fase 1 (Próxima Semana)

### Usuários
- [ ] Estudar endpoints existentes em `/src/routes/usuarios.js`
- [ ] Criar `test/usuarios/usuarios.test.js`
- [ ] Adicionar dados de teste em `test/fixtures/usuarios-fixtures.json`
- [ ] Implementar 12-15 testes
- [ ] Executar `npm test` e validar cobertura
- [ ] Atualizar relatório Mochawesome

### Produtos
- [ ] Estudar endpoints existentes em `/src/routes/produtos.js`
- [ ] Criar `test/produtos/produtos.test.js`
- [ ] Adicionar dados de teste em `test/fixtures/produtos-fixtures.json`
- [ ] Implementar 12-15 testes
- [ ] Executar `npm test` e validar cobertura
- [ ] Atualizar relatório Mochawesome

### Integração
- [ ] Criar cenários de integração entre módulos
- [ ] Exemplo: Criar usuário → Criar produto → Fazer compra
- [ ] Validar relacionamentos

---

## 🛠️ Comandos úteis

```bash
# Executar todos os testes
npm test

# Executar teste específico de um módulo
npm run test:compras
npm run test:usuarios  # (após implementação)
npm run test:produtos  # (após implementação)

# Gerar relatório
npm run test:report

# Executar teste e gerar relatório
npm run test:report:compras

# Watch mode (re-executar testes ao salvar arquivo)
npm run test:watch  # (adicionar script)

# Cobertura (futuro)
npm run test:coverage
```

---

## 📚 Exemplo: Template para Novo Módulo

Copie este template para criar testes de novos módulos:

```javascript
// test/[modulo]/[modulo].test.js
const { expect } = require('chai');
const { 
  fazerRequisicaoGet, 
  fazerRequisicaoPost,
  fazerRequisicaoPut,
  fazerRequisicaoDelete
} = require('../helpers/requisicoes');
const { 
  fazerLoginJoao,
  obterHeadersAutenticados 
} = require('../helpers/auth');
const dados = require('../fixtures/dados-teste.json');

describe('Módulo de [NOME]', () => {
  let token;
  let idRecurso;

  before(async () => {
    // Fazer login
    token = await fazerLoginJoao();
  });

  describe('POST /api/[endpoint] - Criar [RECURSO]', () => {
    it('Deve criar um novo [recurso] com dados válidos', async () => {
      const payload = {
        // dados de teste
      };
      
      const headers = obterHeadersAutenticados(token);
      const resposta = await fazerRequisicaoPost('/api/[endpoint]', payload, headers);
      
      expect(resposta.status).to.equal(201);
      expect(resposta.data).to.have.property('id');
      
      idRecurso = resposta.data.id;
    });
  });

  describe('GET /api/[endpoint] - Listar [RECURSOS]', () => {
    it('Deve listar [recursos] do usuário autenticado', async () => {
      const headers = obterHeadersAutenticados(token);
      const resposta = await fazerRequisicaoGet('/api/[endpoint]', headers);
      
      expect(resposta.status).to.equal(200);
      expect(resposta.data).to.be.an('array');
    });
  });

  describe('GET /api/[endpoint]/:id - Obter [RECURSO] Específico', () => {
    it('Deve obter [recurso] específico', async () => {
      const headers = obterHeadersAutenticados(token);
      const resposta = await fazerRequisicaoGet(`/api/[endpoint]/${idRecurso}`, headers);
      
      expect(resposta.status).to.equal(200);
      expect(resposta.data.id).to.equal(idRecurso);
    });
  });

  describe('PUT /api/[endpoint]/:id - Atualizar [RECURSO]', () => {
    it('Deve atualizar um [recurso] existente', async () => {
      const payload = {
        // dados atualizados
      };
      
      const headers = obterHeadersAutenticados(token);
      const resposta = await fazerRequisicaoPut(`/api/[endpoint]/${idRecurso}`, payload, headers);
      
      expect(resposta.status).to.equal(200);
    });
  });

  describe('DELETE /api/[endpoint]/:id - Deletar [RECURSO]', () => {
    it('Deve deletar um [recurso] existente', async () => {
      const headers = obterHeadersAutenticados(token);
      const resposta = await fazerRequisicaoDelete(`/api/[endpoint]/${idRecurso}`, headers);
      
      expect(resposta.status).to.equal(204);
    });
  });
});
```

---

## 🎓 Conceitos a Estudar

- [ ] Testing pyramids (unitários vs integração vs E2E)
- [ ] Mock vs Stub vs Spy (Sinon.js)
- [ ] Teste de concorrência e race conditions
- [ ] Load testing com Apache JMeter ou Artillery
- [ ] Security testing (OWASP top 10)
- [ ] Contract testing (API contracts)

---

## 📞 Suporte

Se tiver dúvidas ao implementar próximas fases:

1. Consulte `GUIA_TESTES_AUTOMATIZADOS.md` (referência)
2. Revise padrões em `test/compras/compras.test.js`
3. Use helpers em `test/helpers/`
4. Estude a API em `src/routes/`

---

## 🎉 Conclusão

A base está pronta! Agora é expandir a cobertura e integrar com CI/CD.

**Objetivo:** Manter 100% dos testes passando enquanto adicionamos novos módulos. 🚀
