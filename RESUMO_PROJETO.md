# 🛒 API de Compras - Resumo do Projeto

## ✅ Projeto Completo!

Sua API REST para controle de compras foi desenvolvida com sucesso! Aqui está um resumo de tudo que foi criado.

---

## 📋 O Que Foi Entregue

### ✅ Funcionalidades Implementadas

1. **Autenticação com JWT**
   - Login de usuários
   - Geração de tokens com expiração de 24h
   - Validação de tokens em endpoints protegidos
   - Logout por expiração

2. **Gerenciamento de Usuários**
   - Registro de novos usuários
   - Login
   - Listar todos os usuários
   - Buscar usuário específico
   - Validação de dados (email único, senha forte)

3. **Catálogo de Produtos**
   - Listar todos os produtos
   - Buscar produto por ID
   - Visualizar preço e estoque
   - 6 produtos de teste pré-carregados

4. **Sistema de Compras**
   - Criar novas compras
   - Validar estoque antes de comprar
   - Atualizar estoque automaticamente
   - Listar compras do usuário
   - Listar todas as compras (admin)
   - Buscar compra específica

5. **Health Check**
   - Endpoint `/health` para verificar se a API está rodando
   - Retorna status, timestamp e uptime

### ✅ Arquitetura em Camadas

```
Controllers → Services → Repositories → Models
     ↓            ↓            ↓           ↓
  HTTP       Lógica de     Acesso a    Validação
  Routes     Negócio        Dados       e Estrutura
```

**Camadas implementadas:**
- ✅ **Controllers** - Recebem requisições, validam entrada
- ✅ **Services** - Lógica de negócio
- ✅ **Repositories** - Acesso a dados
- ✅ **Models** - Validação e estrutura
- ✅ **Middlewares** - Autenticação e logging
- ✅ **Database** - Banco de dados em memória

### ✅ Documentação

1. **README.md** - Guia completo de uso
   - Como instalar
   - Descrição de todos os endpoints
   - Dados de teste
   - Fluxo de uso recomendado

2. **EXEMPLOS.md** - Exemplos práticos
   - Exemplos de requisições com curl
   - Exemplos em JavaScript
   - Tratamento de erros

3. **DOCUMENTACAO_TECNICA.md** - Documentação interna
   - Arquitetura detalhada
   - Sistema de logging
   - Padrões de resposta
   - Pontos de extensão

4. **Swagger Interactive** - Documentação interativa
   - Acesse: http://localhost:3000/api/docs
   - Teste endpoints diretamente
   - Veja modelos de dados

### ✅ Sistema de Logging

Logs estruturados por camada:
- **[Server]** - Eventos do servidor
- **[HTTP]** - Requisições HTTP (método, status, duração)
- **[Controllers]** - Ações dos controllers
- **[Services]** - Lógica de negócio
- **[Repositories]** - Operações de dados
- **[Middlewares]** - Autenticação
- **[Database]** - Inicialização

Exemplo de logs:
```
[2026-12-02T01:42:12.569Z] [PurchaseService] Compra criada com sucesso: 51f6dc84-b96a-4b9f-8c51-eaf138b1d064
[2026-12-02T01:42:12.569Z] [HTTP] POST /api/purchases - Status: 201 - 12ms
```

### ✅ Dados de Teste Pré-carregados

**Usuários:**
- João Silva (joao@example.com / senha123)
- Maria Santos (maria@example.com / senha456)
- Pedro Oliveira (pedro@example.com / senha789)

**Produtos:**
- Notebook Dell - R$ 2.500,00
- Mouse Logitech - R$ 85,00
- Teclado Mecânico - R$ 350,00
- Monitor 27" - R$ 1.200,00
- Webcam Full HD - R$ 220,00
- Headset Gamer - R$ 320,00

**Compras:**
- 3 compras de teste (algumas concluídas, uma pendente)

---

## 🚀 Como Usar

### 1. Instalar Dependências
```bash
npm install
```

### 2. Iniciar o Servidor
```bash
npm start
```
Ou para desenvolvimento (reinicia automaticamente):
```bash
npm run dev
```

### 3. Acessar a API
- **API**: http://localhost:3000
- **Health**: http://localhost:3000/health
- **Swagger Docs**: http://localhost:3000/api/docs

### 4. Testar Endpoints

**Login:**
```bash
curl -X POST http://localhost:3000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"joao@example.com","password":"senha123"}'
```

**Listar Produtos:**
```bash
curl http://localhost:3000/api/products
```

**Criar Compra** (usar token do login):
```bash
curl -X POST http://localhost:3000/api/purchases \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <SEU_TOKEN>" \
  -d '{
    "items": [
      {"productId":"prod-001","quantity":1,"price":2500.00}
    ]
  }'
```

---

## 📁 Estrutura do Projeto

```
Curso API IA/
├── package.json                      # Dependências e scripts
├── README.md                         # Guia de uso
├── EXEMPLOS.md                       # Exemplos de requisições
├── DOCUMENTACAO_TECNICA.md           # Documentação interna
├── RESUMO_PROJETO.md                 # Este arquivo
└── src/
    ├── server.js                     # Servidor principal
    ├── config.js                     # Configuração e Logger
    ├── swagger.js                    # Documentação Swagger
    ├── controllers/
    │   ├── userController.js         # Rotas de usuários
    │   ├── productController.js      # Rotas de produtos
    │   └── purchaseController.js     # Rotas de compras
    ├── services/
    │   ├── AuthService.js            # Autenticação JWT
    │   ├── UserService.js            # Lógica de usuários
    │   ├── ProductService.js         # Lógica de produtos
    │   └── PurchaseService.js        # Lógica de compras
    ├── repositories/
    │   ├── UserRepository.js         # Acesso a usuários
    │   ├── ProductRepository.js      # Acesso a produtos
    │   └── PurchaseRepository.js     # Acesso a compras
    ├── models/
    │   ├── User.js                   # Modelo e validação de usuário
    │   ├── Product.js                # Modelo e validação de produto
    │   └── Purchase.js               # Modelo e validação de compra
    ├── middlewares/
    │   ├── authMiddleware.js         # Validação JWT
    │   └── loggingMiddleware.js      # Logging HTTP
    └── database/
        └── memory.js                 # Banco de dados em memória
```

---

## 📊 Endpoints Disponíveis

### Health
- `GET /health` - Verificar saúde da API

### Usuários
- `POST /api/users/register` - Registrar novo usuário
- `POST /api/users/login` - Login de usuário
- `GET /api/users` - Listar todos (protegido)
- `GET /api/users/:id` - Obter específico (protegido)

### Produtos
- `GET /api/products` - Listar todos
- `GET /api/products/:id` - Obter específico

### Compras
- `POST /api/purchases` - Criar compra (protegido)
- `GET /api/purchases` - Listar minhas compras (protegido)
- `GET /api/purchases/:id` - Obter específica (protegido)
- `GET /api/purchases/admin/all` - Listar todas (protegido)

---

## 🔐 Autenticação

A API usa JWT (JSON Web Tokens) para autenticação:

1. **Fazer login**
   ```bash
   curl -X POST http://localhost:3000/api/users/login \
     -H "Content-Type: application/json" \
     -d '{"email":"joao@example.com","password":"senha123"}'
   ```

2. **Copiar o token** da resposta

3. **Usar em endpoints protegidos**
   ```bash
   curl http://localhost:3000/api/users \
     -H "Authorization: Bearer <TOKEN>"
   ```

**Características:**
- Expiração: 24 horas
- Chave secreta: `sua_chave_secreta_super_segura_123`
- Pode ser alterada via variável de ambiente `JWT_SECRET`

---

## 🛠️ Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **jsonwebtoken** - Autenticação JWT
- **swagger-ui-express** - Documentação interativa
- **uuid** - Geração de IDs únicos

**Dependências:**
```json
{
  "express": "^4.18.2",
  "jsonwebtoken": "^9.0.0",
  "swagger-ui-express": "^4.6.0",
  "uuid": "^9.0.0"
}
```

---

## 📝 Validações Implementadas

### Usuários
✅ Nome obrigatório e não vazio
✅ Email obrigatório e válido
✅ Email único (não pode repetir)
✅ Senha mínimo 6 caracteres

### Produtos
✅ Nome obrigatório
✅ Preço obrigatório e > 0
✅ Estoque obrigatório e >= 0

### Compras
✅ Usuário obrigatório
✅ Items não podem estar vazios
✅ Verificação de estoque
✅ Total calculado automaticamente

---

## 🧪 Como Testar

### Via Swagger UI
1. Acesse: http://localhost:3000/api/docs
2. Clique em "Try it out" em qualquer endpoint
3. Preencha os dados
4. Clique "Execute"

### Via cURL (linha de comando)
Veja exemplos em `EXEMPLOS.md`

### Via Postman/Insomnia
1. Importe a URL base: `http://localhost:3000`
2. Configure autenticação Bearer Token
3. Teste endpoints

---

## 🔍 Investigando Erros com Logs

A API registra todas as operações. Exemplo de rastreamento de erro:

```
[2026-12-02T01:45:00.123Z] [AuthMiddleware] ERROR: Token não fornecido
[2026-12-02T01:45:00.124Z] [HTTP] POST /api/purchases - Status: 401 - 2ms
```

Veja `DOCUMENTACAO_TECNICA.md` para mais detalhes sobre logging.

---

## ⚠️ Considerações Importantes

### Dados em Memória
- Os dados são perdidos ao reiniciar o servidor
- Ideal para desenvolvimento e testes
- Para produção, use banco de dados (MongoDB, PostgreSQL, etc)

### Senhas Não Criptografadas
- As senhas são armazenadas em texto plano
- Em produção, use bcrypt ou similar
- Veja como melhorar em DOCUMENTACAO_TECNICA.md

### Sem Rate Limiting
- Nenhuma limitação de requisições por IP
- Adicionar em produção para evitar abuso

---

## 🚀 Próximos Passos Sugeridos

### Curto Prazo
- [ ] Testar todos os endpoints com Swagger UI
- [ ] Adicionar testes automatizados (Jest, Mocha)
- [ ] Implementar criptografia de senhas (bcrypt)

### Médio Prazo
- [ ] Mudar para banco de dados persistente (MongoDB/PostgreSQL)
- [ ] Adicionar paginação de resultados
- [ ] Implementar sistema de cupons/desconto
- [ ] Adicionar filtros de busca

### Longo Prazo
- [ ] Rate limiting e proteção DDoS
- [ ] CORS configurado
- [ ] Documentação de API (OpenAPI/Swagger)
- [ ] CI/CD pipeline
- [ ] Monitoramento e alertas
- [ ] Logs centralizados (Elasticsearch)

---

## 📞 Suporte

### Dúvidas Frequentes

**P: Como alterar a porta padrão?**
R: Use a variável de ambiente PORT:
```bash
PORT=3001 npm start
```

**P: Como mudar a chave JWT?**
R: Use a variável de ambiente JWT_SECRET:
```bash
JWT_SECRET=minha_chave_secreta npm start
```

**P: Posso usar isso em produção?**
R: Não sem mudanças. Recomenda-se:
- Adicionar criptografia de senhas
- Usar banco de dados persistente
- Adicionar rate limiting
- Configurar CORS
- Usar HTTPS
- Implementar testes

**P: Como testo sem perder dados?**
R: Os dados em memória são perdidos ao reiniciar, o que é bom para testes. Para dados persistentes, implemente um banco de dados real.

---

## 📚 Referências Rápidas

| Arquivo | Propósito |
|---------|-----------|
| `README.md` | 👉 **COMECE AQUI** - Guia de uso |
| `EXEMPLOS.md` | Exemplos de requisições |
| `DOCUMENTACAO_TECNICA.md` | Arquitetura e logs |
| `src/server.js` | Ponto de entrada da aplicação |
| `src/config.js` | Configuração e logger |
| `src/swagger.js` | Documentação Swagger |

---

## ✨ Resumo da Entrega

| Item | Status | Detalhes |
|------|--------|----------|
| Autenticação JWT | ✅ | 24h de expiração, Bearer token |
| Endpoints CRUD | ✅ | Usuários, Produtos, Compras |
| Banco de Dados | ✅ | Em memória, sem instalação |
| Dados de Teste | ✅ | 3 usuários, 6 produtos, 3 compras |
| Documentação Swagger | ✅ | Interativa em /api/docs |
| Health Check | ✅ | Endpoint /health |
| Sistema de Logs | ✅ | Por camada, timestamps ISO |
| Arquitetura em Camadas | ✅ | Controllers, Services, Repositories, Models |
| README | ✅ | Completo com exemplos |
| Sem Testes Automatizados | ✅ | Como solicitado |

---

## 🎉 Parabéns!

Sua API de Compras está completa e pronta para uso! 

**Próximo passo**: Acesse http://localhost:3000/api/docs e teste a API usando o Swagger UI!

---

**Versão**: 1.0.0  
**Data**: 2026-12-02  
**Desenvolvido com**: Express.js + Node.js + JWT  

Aproveite sua nova API! 🚀
