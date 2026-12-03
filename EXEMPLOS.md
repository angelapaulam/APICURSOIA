# Exemplos de Uso - API de Compras

Este arquivo contém exemplos práticos de como usar todos os endpoints da API.

## 📋 Resumo de Autenticação por Endpoint

| Endpoint | Método | Requer Token? | Descrição |
|----------|--------|:-----:|-----------|
| `/health` | GET | ❌ | Verificar saúde da API |
| `/api/users/register` | POST | ❌ | Registrar novo usuário (público) |
| `/api/users/login` | POST | ❌ | Fazer login (público) |
| `/api/users` | GET | ✅ | Listar todos os usuários |
| `/api/users/:id` | GET | ✅ | Obter usuário específico |
| `/api/products` | GET | ❌ | Listar produtos (público) |
| `/api/products/:id` | GET | ❌ | Obter produto específico (público) |
| `/api/purchases` | POST | ✅ | Realizar compra |
| `/api/purchases` | GET | ✅ | Listar compras do usuário |
| `/api/purchases/:id` | GET | ✅ | Obter compra específica |
| `/api/purchases/admin/all` | GET | ✅ | Listar todas as compras |

---

## 1. Health Check

```bash
curl http://localhost:3000/health
```

**Resposta:**
```json
{
  "status": "healthy",
  "timestamp": "2026-12-02T01:37:39.354Z",
  "uptime": 36.9387912
}
```

## 2. Registrar Novo Usuário (Sem Autenticação ✅)

**Este endpoint é PÚBLICO - não requer token!**

```bash
curl -X POST http://localhost:3000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Ana Costa",
    "email": "ana@example.com",
    "password": "senha999"
  }'
```

**Resposta:**
```json
{
  "message": "Usuário registrado com sucesso",
  "user": {
    "id": "uuid-gerado",
    "name": "Ana Costa",
    "email": "ana@example.com"
  }
}
```

## 3. Login de Usuário (Sem Autenticação ✅)

**Este endpoint é PÚBLICO - não requer token!**
**Você RECEBERÁ um token nesta resposta para usar depois.**

```bash
curl -X POST http://localhost:3000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "joao@example.com",
    "password": "senha123"
  }'
```

**Resposta:**
```json
{
  "message": "Login bem-sucedido",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user-001",
    "name": "João Silva",
    "email": "joao@example.com"
  }
}
```

**Guarde o token para usar nos próximos passos!**

## 4. Listar Todos os Usuários (Requer Autenticação ✅ Token)

**Este endpoint é PROTEGIDO - requer token no header!**

```bash
curl http://localhost:3000/api/users \
  -H "Authorization: Bearer SEU_TOKEN_AQUI"
```

**Resposta:**
```json
{
  "message": "Usuários listados com sucesso",
  "total": 3,
  "users": [
    {
      "id": "user-001",
      "name": "João Silva",
      "email": "joao@example.com",
      "createdAt": "2026-12-01T00:00:00.000Z"
    },
    {
      "id": "user-002",
      "name": "Maria Santos",
      "email": "maria@example.com",
      "createdAt": "2026-12-01T00:00:00.000Z"
    },
    {
      "id": "user-003",
      "name": "Pedro Oliveira",
      "email": "pedro@example.com",
      "createdAt": "2026-12-01T00:00:00.000Z"
    }
  ]
}
```

## 5. Obter Usuário Específico (Requer Autenticação ✅ Token)

**Este endpoint é PROTEGIDO - requer token no header!**

```bash
curl http://localhost:3000/api/users/user-001 \
  -H "Authorization: Bearer SEU_TOKEN_AQUI"
```

**Resposta:**
```json
{
  "message": "Usuário obtido com sucesso",
  "user": {
    "id": "user-001",
    "name": "João Silva",
    "email": "joao@example.com",
    "createdAt": "2026-12-01T00:00:00.000Z"
  }
}
```

## 6. Listar Todos os Produtos (Sem Autenticação ✅)

**Este endpoint é PÚBLICO - não requer token!**

```bash
curl http://localhost:3000/api/products
```

**Resposta:**
```json
{
  "message": "Produtos listados com sucesso",
  "total": 6,
  "products": [
    {
      "id": "prod-001",
      "name": "Notebook Dell",
      "description": "Notebook com processador Intel i7",
      "price": 2500,
      "stock": 15
    },
    {
      "id": "prod-002",
      "name": "Mouse Logitech",
      "description": "Mouse sem fio com precisão alta",
      "price": 85,
      "stock": 50
    },
    // ... mais produtos
  ]
}
```

## 7. Obter Produto Específico (Sem Autenticação ✅)

**Este endpoint é PÚBLICO - não requer token!**

```bash
curl http://localhost:3000/api/products/prod-001
```

**Resposta:**
```json
{
  "message": "Produto obtido com sucesso",
  "product": {
    "id": "prod-001",
    "name": "Notebook Dell",
    "description": "Notebook com processador Intel i7",
    "price": 2500,
    "stock": 15
  }
}
```

## 8. Criar Nova Compra (Requer Autenticação ✅ Token)

**Este endpoint é PROTEGIDO - requer token no header!**
**Você deve estar logado para fazer uma compra.**

```bash
curl -X POST http://localhost:3000/api/purchases \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN_AQUI" \
  -d '{
    "items": [
      {
        "productId": "prod-001",
        "quantity": 1,
        "price": 2500.00
      },
      {
        "productId": "prod-002",
        "quantity": 2,
        "price": 85.00
      }
    ]
  }'
```

**Resposta:**
```json
{
  "message": "Compra realizada com sucesso",
  "purchase": {
    "id": "uuid-gerado",
    "userId": "user-001",
    "items": [
      {
        "productId": "prod-001",
        "quantity": 1,
        "price": 2500
      },
      {
        "productId": "prod-002",
        "quantity": 2,
        "price": 85
      }
    ],
    "totalPrice": 2670,
    "status": "completed"
  }
}
```

## 9. Listar Compras do Usuário Autenticado (Requer Autenticação ✅ Token)

**Este endpoint é PROTEGIDO - requer token no header!**
**Você verá apenas suas próprias compras.**

```bash
curl http://localhost:3000/api/purchases \
  -H "Authorization: Bearer SEU_TOKEN_AQUI"
```

**Resposta:**
```json
{
  "message": "Compras do usuário listadas com sucesso",
  "total": 2,
  "purchases": [
    {
      "id": "purchase-001",
      "userId": "user-001",
      "items": [
        {
          "productId": "prod-001",
          "quantity": 1,
          "price": 2500
        }
      ],
      "totalPrice": 2500,
      "status": "completed",
      "createdAt": "2026-11-25T00:00:00.000Z"
    }
  ]
}
```

## 10. Obter Compra Específica (Requer Autenticação ✅ Token)

**Este endpoint é PROTEGIDO - requer token no header!**
**Você só pode acessar suas próprias compras.**

```bash
curl http://localhost:3000/api/purchases/purchase-001 \
  -H "Authorization: Bearer SEU_TOKEN_AQUI"
```

**Resposta:**
```json
{
  "message": "Compra obtida com sucesso",
  "purchase": {
    "id": "purchase-001",
    "userId": "user-001",
    "items": [
      {
        "productId": "prod-001",
        "quantity": 1,
        "price": 2500
      },
      {
        "productId": "prod-002",
        "quantity": 2,
        "price": 85
      }
    ],
    "totalPrice": 2670,
    "status": "completed",
    "createdAt": "2026-11-25T00:00:00.000Z"
  }
}
```

## 11. Listar Todas as Compras (Admin - Requer Autenticação ✅ Token)

**Este endpoint é PROTEGIDO - requer token no header!**
**Mostra todas as compras de todos os usuários.**

```bash
curl http://localhost:3000/api/purchases/admin/all \
  -H "Authorization: Bearer SEU_TOKEN_AQUI"
```

**Resposta:**
```json
{
  "message": "Todas as compras listadas com sucesso",
  "total": 3,
  "purchases": [
    {
      "id": "purchase-001",
      "userId": "user-001",
      "items": [...],
      "totalPrice": 2670,
      "status": "completed",
      "createdAt": "2026-11-25T00:00:00.000Z"
    },
    // ... mais compras
  ]
}
```

## 12. Testar Documentação Swagger

Acesse em seu navegador:
```
http://localhost:3000/api/docs
```

Você terá uma interface interativa para testar todos os endpoints!

## Exemplos com Node.js / JavaScript

### Fazer Login e Usar o Token

```javascript
// 1. Fazer login
const loginResponse = await fetch('http://localhost:3000/api/users/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'joao@example.com',
    password: 'senha123'
  })
});

const loginData = await loginResponse.json();
const token = loginData.token;

// 2. Usar o token para fazer uma compra
const purchaseResponse = await fetch('http://localhost:3000/api/purchases', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    items: [
      {
        productId: 'prod-003',
        quantity: 1,
        price: 350.00
      }
    ]
  })
});

const purchaseData = await purchaseResponse.json();
console.log('Compra realizada:', purchaseData);

// 3. Listar compras
const purchasesResponse = await fetch('http://localhost:3000/api/purchases', {
  headers: { 'Authorization': `Bearer ${token}` }
});

const purchasesData = await purchasesResponse.json();
console.log('Minhas compras:', purchasesData.purchases);
```

## Tratamento de Erros Comuns

### 1. Token Faltando
```
Status: 401
{
  "error": "Token não fornecido"
}
```

### 2. Token Inválido ou Expirado
```
Status: 403
{
  "error": "Token inválido ou expirado"
}
```

### 3. Email ou Senha Incorretos
```
Status: 401
{
  "error": "Email ou senha incorretos"
}
```

### 4. Email Já Cadastrado
```
Status: 400
{
  "error": "Email já cadastrado"
}
```

### 5. Estoque Insuficiente
```
Status: 400
{
  "error": "Estoque insuficiente para Notebook Dell"
}
```

### 6. Produto Não Encontrado
```
Status: 404
{
  "error": "Produto não encontrado"
}
```

### 7. Usuário Não Autorizado (tentando acessar compra de outro usuário)
```
Status: 403
{
  "error": "Você não tem permissão para acessar esta compra"
}
```

## Fluxo Completo de Teste

1. **Health Check**
   ```bash
   curl http://localhost:3000/health
   ```

2. **Login**
   ```bash
   curl -X POST http://localhost:3000/api/users/login \
     -H "Content-Type: application/json" \
     -d '{"email":"joao@example.com","password":"senha123"}'
   ```
   Copie o token!

3. **Ver Produtos**
   ```bash
   curl http://localhost:3000/api/products
   ```

4. **Criar Compra** (use o token)
   ```bash
   curl -X POST http://localhost:3000/api/purchases \
     -H "Content-Type: application/json" \
     -H "Authorization: Bearer TOKEN_AQUI" \
     -d '{
       "items": [
         {"productId":"prod-002","quantity":5,"price":85}
       ]
     }'
   ```

5. **Ver Minhas Compras** (use o token)
   ```bash
   curl http://localhost:3000/api/purchases \
     -H "Authorization: Bearer TOKEN_AQUI"
   ```

---

**Dica**: Você pode usar ferramentas como Postman ou Insomnia para facilitar os testes, ou acessar a documentação interativa do Swagger em `http://localhost:3000/api/docs`!
