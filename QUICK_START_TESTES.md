# ⚡ Quick Start: Testes Automatizados

## 🚀 Iniciar em 60 Segundos

### 1. Certifique-se de que a API está rodando

```bash
npm run dev
```

Aguarde até ver: `✅ Servidor iniciado na porta 3000`

### 2. Em outro terminal, execute os testes

```bash
npm test
```

**Resultado esperado:**
```
  16 passing (148ms)
```

### 3. (Opcional) Gerar relatório HTML

```bash
npm run test:report
```

Abra em seu navegador: `test/relatorios/relatorio.html`

---

## 📋 Comandos Disponíveis

```bash
npm test                    # Executar todos os testes
npm run test:compras        # Executar apenas testes de compras
npm run test:report         # Gerar relatório HTML
npm run test:report:compras # Relatório apenas de compras
```

---

## 🔧 Configuração Rápida

### Ajustar Variáveis de Ambiente

Edite `.env`:

```env
API_BASE_URL=http://localhost:3000
TEST_TIMEOUT=10000
TEST_USER_JOAO_EMAIL=joao@email.com
TEST_USER_JOAO_PASSWORD=joao123
```

### Ajustar Dados de Teste

Edite `test/fixtures/dados-teste.json`:

```json
{
  "usuarios": [ /* ... */ ],
  "produtos": [ /* ... */ ],
  "compras": [ /* ... */ ]
}
```

---

## 📊 Que Testes Existem?

| Teste | O que valida |
|-------|-------------|
| **CT01** | Criar compra com dados válidos (201) |
| **CT02** | Falhar com estoque insuficiente (400) |
| **CT03** | Rejeitar sem autenticação (401) |
| **CT04** | Listar compras do usuário (200) |
| **CT05** | Rejeitar listagem sem autenticação (401) |
| **CT06** | Obter compra específica (200) |
| **CT07** | Retornar 404 para compra inexistente |
| **CT08** | Rejeitar acesso a compra de outro usuário (403) |
| **CT09** | Rejeitar obtenção sem autenticação (401) |
| **CT10** | Criar compra com um único item (201) |
| **Validação** | Campos obrigatórios presentes |
| **Validação** | Cálculo correto de totalPrice |
| **Validação** | Items é um array não vazio |
| **Schema** | Resposta conforme Swagger (201) |
| **Schema** | Resposta de erro conforme Swagger (400) |
| **Schema** | Listagem conforme Swagger (200) |

---

## 🛠️ Troubleshooting Rápido

### ❌ Erro: "ECONNREFUSED"
**Solução:** A API não está rodando
```bash
npm run dev  # Em outro terminal
```

### ❌ Erro: "401 Unauthorized"
**Solução:** Usuários não existem no banco
1. Verifique se `.env` tem credenciais corretas
2. Crie os usuários no banco:
   - joao@email.com / joao123
   - maria@email.com / maria123
   - pedro@email.com / pedro123

### ❌ Erro: "Timeout"
**Solução:** Aumentar timeout em `.env`
```env
TEST_TIMEOUT=15000  # 15 segundos
```

---

## ✍️ Adicionar Novo Teste

Abra `test/compras/compras.test.js` e adicione:

```javascript
it('Novo teste', async () => {
  // Arrange
  const payload = { /* dados */ };
  const headers = obterHeadersAutenticados(tokenJoao);

  // Act
  const resposta = await fazerRequisicaoPost('/api/purchases', payload, headers);

  // Assert
  expect(resposta.status).to.equal(201);
  expect(resposta.data).to.have.property('id');
});
```

Depois execute: `npm test`

---

## 📂 Arquivos Importantes

```
test/
├── compras/compras.test.js          ← Todos os testes
├── fixtures/dados-teste.json        ← Dados de teste
├── helpers/
│   ├── auth.js                      ← Login, tokens
│   └── requisicoes.js               ← GET, POST, PUT, DELETE
└── relatorios/relatorio.html        ← Relatório (após npm run test:report)

.env                                 ← Variáveis (credenciais, URLs)
.mocharc.json                        ← Config do Mocha
```

---

## 🎯 Próximas Fases

Veja [`PROXIMOS_PASSOS.md`](./PROXIMOS_PASSOS.md) para:
- Expandir testes para Usuários e Produtos
- Adicionar testes de performance
- Integrar com GitHub Actions CI/CD

---

## 📚 Referências

- **Mocha:** https://mochajs.org/
- **Chai:** https://www.chaijs.com/
- **Axios:** https://axios-http.com/
- **Mochawesome:** https://adamgruber.github.io/mochawesome/

---

## 🎉 Pronto!

Você agora tem:
✅ 16 testes automatizados
✅ 100% passando
✅ Relatórios HTML
✅ Código profissional

**Próximo passo:** `npm test` e veja tudo funcionar! 🚀
