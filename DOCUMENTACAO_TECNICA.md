# Documentação Técnica - API de Compras

## Arquitetura e Camadas

### 1. Camada de Server
**Arquivo**: `src/server.js`

Responsável por:
- Inicializar a aplicação Express
- Registrar middlewares globais
- Montar as rotas
- Configurar Swagger
- Implementar tratamento de erros global
- Gerenciar graceful shutdown

### 2. Camada de Controllers
**Arquivos**: 
- `src/controllers/userController.js`
- `src/controllers/productController.js`
- `src/controllers/purchaseController.js`

Responsável por:
- Receber requisições HTTP
- Validar dados de entrada
- Chamar serviços apropriados
- Retornar respostas com status codes corretos
- Registrar rotas e verbos HTTP

**Padrão de rotas:**
```javascript
router.post('/register', (req, res) => { ... });
router.get('/:id', authenticateToken, (req, res) => { ... });
```

### 3. Camada de Services
**Arquivos**:
- `src/services/AuthService.js` - Autenticação com JWT
- `src/services/UserService.js` - Lógica de usuários
- `src/services/ProductService.js` - Lógica de produtos
- `src/services/PurchaseService.js` - Lógica de compras

Responsável por:
- Implementar regras de negócio
- Validar dados de negócio
- Coordenar operações entre repositórios
- Retornar respostas estruturadas

**Padrão de resposta:**
```javascript
{
  success: true/false,
  data: { ... },
  error: "mensagem"
}
```

### 4. Camada de Repositories
**Arquivos**:
- `src/repositories/UserRepository.js`
- `src/repositories/ProductRepository.js`
- `src/repositories/PurchaseRepository.js`

Responsável por:
- Abstrair acesso a dados
- Implementar operações CRUD
- Coordenar com banco de dados
- Facilitar testes e mudança de banco de dados

**Operações disponíveis:**
- `findAll()` - Listar todos
- `findById(id)` - Buscar por ID
- `create(data)` - Criar novo
- `update(id, data)` - Atualizar
- `delete(id)` - Deletar

### 5. Camada de Models
**Arquivos**:
- `src/models/User.js`
- `src/models/Product.js`
- `src/models/Purchase.js`

Responsável por:
- Definir estrutura dos dados
- Validar dados
- Implementar regras de negócio específicas do modelo

**Padrão:**
```javascript
class User {
  constructor(name, email, password) { ... }
  
  static validate(user) { ... }
  
  static isValidEmail(email) { ... }
}
```

### 6. Camada de Middlewares
**Arquivos**:
- `src/middlewares/authMiddleware.js` - Autenticação JWT
- `src/middlewares/loggingMiddleware.js` - Logging HTTP

Responsável por:
- Processar requisições antes dos controllers
- Validar autenticação
- Registrar informações de requisições
- Implementar cross-cutting concerns

### 7. Camada de Database
**Arquivo**: `src/database/memory.js`

Responsável por:
- Gerenciar dados em memória
- Implementar singleton pattern
- Inicializar dados de teste
- Fornecer operações básicas de CRUD

### 8. Configuração
**Arquivo**: `src/config.js`

Responsável por:
- Variáveis de ambiente
- Sistema de logging estruturado
- Constantes da aplicação

## Sistema de Logging

### Estrutura de Logs

Cada log inclui:
1. **Timestamp ISO** - Hora exata da operação
2. **Camada** - Onde o evento foi gerado
3. **Mensagem** - Descrição do evento
4. **Dados opcionais** - Informações adicionais

### Formato
```
[TIMESTAMP] [CAMADA] MENSAGEM | DADOS
```

### Exemplo
```
[2026-12-02T01:42:12.569Z] [PurchaseService] Compra criada com sucesso: 51f6dc84-b96a-4b9f-8c51-eaf138b1d064
```

### Tipos de Log

#### 1. Logger.log()
Registra eventos normais de aplicação.
```javascript
Logger.log('UserService', 'Usuário registrado com sucesso');
```

#### 2. Logger.error()
Registra erros e exceções.
```javascript
Logger.error('UserController', 'Email já cadastrado');
```

#### 3. Logger.debug()
Registra informações de debug (apenas em desenvolvimento).
```javascript
Logger.debug('UserRepository', 'Buscando usuário por ID: user-001');
```

### Camadas que Registram Logs

| Camada | Tipo | Eventos |
|--------|------|---------|
| **Server** | INFO, ERROR | Inicialização, rotas não encontradas, erros |
| **HTTP** | INFO | Método, path, status, duração |
| **Controllers** | INFO, ERROR | Requisições, validações |
| **Services** | INFO, ERROR, DEBUG | Lógica de negócio, cálculos |
| **Repositories** | INFO, DEBUG | Operações de dados |
| **Middlewares** | INFO, ERROR | Autenticação, processamento |
| **Database** | INFO | Inicialização, dados carregados |

### Investigando Erros com Logs

Exemplo de rastreamento de erro:

```
// 1. Usuário tenta criar compra sem token
[2026-12-02T01:45:00.123Z] [AuthMiddleware] ERROR: Token não fornecido

// 2. Requisição falha
[2026-12-02T01:45:00.124Z] [HTTP] POST /api/purchases - Status: 401 - 2ms

// 3. Investigar problema
[2026-12-02T01:46:00.456Z] [AuthMiddleware] DEBUG: Validando token JWT
[2026-12-02T01:46:00.457Z] [AuthService] DEBUG: Verificando token JWT
[2026-12-02T01:46:00.458Z] [AuthMiddleware] Usuário autenticado: joao@example.com
```

## Fluxo de Requisição

### Exemplo: Criação de Compra

```
1. CLIENTE
   POST /api/purchases
   Headers: Authorization: Bearer <token>
   Body: { items: [...] }

2. MIDDLEWARE: loggingMiddleware
   [HTTP] Registra início da requisição

3. MIDDLEWARE: authMiddleware
   [AuthMiddleware] Valida token JWT
   [AuthService] Verifica token

4. CONTROLLER: purchaseController
   [PurchaseController] POST /api/purchases
   Valida dados de entrada

5. SERVICE: PurchaseService
   [PurchaseService] Inicia processo de compra
   [ProductRepository] Verifica estoque
   [PurchaseRepository] Cria compra
   [ProductRepository] Atualiza estoque

6. RESPONSE
   201 Created
   { purchase: {...} }

7. MIDDLEWARE: loggingMiddleware
   [HTTP] POST /api/purchases - Status: 201 - 25ms
```

## Padrão de Resposta da API

### Sucesso
```json
{
  "message": "Descrição do sucesso",
  "user|product|purchase": { /* dados */ },
  "total": 5,
  "purchases": [ /* array de dados */ ]
}
```

**Status: 200, 201**

### Erro de Validação
```json
{
  "error": "Descrição do erro"
}
```

**Status: 400**

### Não Autorizado
```json
{
  "error": "Descrição do erro"
}
```

**Status: 401 (sem token)**
**Status: 403 (token inválido ou permissão negada)**

### Não Encontrado
```json
{
  "error": "Descrição do erro"
}
```

**Status: 404**

### Erro do Servidor
```json
{
  "error": "Erro interno do servidor",
  "message": "Descrição técnica (apenas em development)"
}
```

**Status: 500**

## Autenticação JWT

### Token Structure
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.
eyJpZCI6InVzZXItMDAxIiwibmFtZSI6Ikpvw6NvIiwiaWF0IjoxNTk2MTc1NzE0fQ.
4W0t7mUs0XEeDuZ_GvFDQw5z01p8toCv0IPnO3ZUrqM
```

Composto por:
1. **Header** - Tipo e algoritmo
2. **Payload** - Dados do usuário
3. **Signature** - Assinatura

### Payload Padrão
```javascript
{
  id: "user-id",
  email: "user@example.com",
  name: "User Name",
  iat: 1596175714,  // Issued at
  exp: 1596262114   // Expiration
}
```

### Usar Token
```javascript
// Header
Authorization: Bearer <token>

// Verificação
const verification = AuthService.verifyToken(token);
if (verification.valid) {
  const userData = verification.data;
}
```

## Validações Implementadas

### Usuários
- ✅ Nome: obrigatório, não vazio
- ✅ Email: obrigatório, formato válido, único
- ✅ Senha: obrigatório, mínimo 6 caracteres

### Produtos
- ✅ Nome: obrigatório
- ✅ Preço: obrigatório, > 0
- ✅ Estoque: obrigatório, >= 0

### Compras
- ✅ Usuário: obrigatório, autenticado
- ✅ Items: array não vazio
- ✅ Cada item: productId, quantity > 0, price > 0
- ✅ Estoque: verificado antes da compra
- ✅ Total: calculado automaticamente

## Pontos de Extensão

### 1. Adicionar Novo Endpoint

**Step 1**: Criar controller
```javascript
// src/controllers/newController.js
router.get('/list', (req, res) => { ... });
```

**Step 2**: Criar service
```javascript
// src/services/NewService.js
class NewService { ... }
```

**Step 3**: Registrar route
```javascript
// src/server.js
app.use('/api/new', newController);
```

**Step 4**: Atualizar Swagger
```javascript
// src/swagger.js
paths: {
  '/api/new': { ... }
}
```

### 2. Mudar Banco de Dados

**Arquivo**: `src/database/memory.js`

Implementar interface compatível:
```javascript
{
  getAllUsers(): [],
  getUserById(id): {},
  createUser(user): {},
  // ... outras operações
}
```

### 3. Adicionar Validações Customizadas

**Services**: Adicionar lógica no service
**Models**: Adicionar método `validate()`
**Middlewares**: Adicionar middleware customizado

## Performance e Otimizações

### Considerações Atuais
- Banco de dados em memória (rápido)
- Sem paginação (todos os dados retornados)
- Sem cache (recalcula sempre)

### Melhorias Sugeridas
- [ ] Adicionar paginação com limit/offset
- [ ] Implementar índices de busca
- [ ] Adicionar cache em memória (Redis)
- [ ] Lazy loading de relacionamentos
- [ ] Compressão de respostas (gzip)

## Segurança

### Implementado
- ✅ Autenticação com JWT
- ✅ Validação de entrada
- ✅ Isolamento de dados por usuário

### Recomendado em Produção
- [ ] HTTPS obrigatório
- [ ] Rate limiting
- [ ] CORS configurado
- [ ] Criptografia de senhas com bcrypt
- [ ] Validação de CSRF
- [ ] Sanitização de input
- [ ] Logging de segurança
- [ ] Monitoramento de erros

## Monitoramento

### Logs para Monitorar

1. **Erros de Autenticação**
   ```
   [AuthMiddleware] ERROR: Token inválido ou expirado
   ```

2. **Falhas de Validação**
   ```
   [UserService] ERROR: Falha na validação
   ```

3. **Problemas de Estoque**
   ```
   [PurchaseService] ERROR: Estoque insuficiente para Notebook Dell
   ```

4. **Erros de Servidor**
   ```
   [Server] ERROR: Erro não tratado
   ```

### Métricas Úteis
- Tempo médio de resposta (HTTP logs)
- Taxa de erro por endpoint
- Usuários únicos por dia
- Valor total de compras
- Taxa de estoque baixo

---

**Mantido para referência técnica**  
Consulte README.md para usar a API  
Consulte EXEMPLOS.md para exemplos práticos
