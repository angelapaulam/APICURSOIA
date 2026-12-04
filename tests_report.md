# Relatório de Testes - Validação de JSON Schema da API de Compras

**Data**: 03/12/2026, 21:18:23

## Resumo Executivo

- **Total de Testes**: 20
- **Testes Passados**: 20 ✓
- **Testes Falhados**: 0 ✗
- **Taxa de Sucesso**: 100.00%

---

## Teste 1: GET /health - 200 OK

### Informações do Teste
- **Status**: ✓ PASSOU
- **Método HTTP**: `GET`
- **Endpoint**: `/health`
- **Status Code Esperado**: 200
- **Status Code Obtido**: 200

### Requisição
Nenhum corpo de requisição

### JSON Schema Esperado
```json
{
  "type": "object"
}
```

### Resposta Obtida
```json
{
  "status": "healthy",
  "timestamp": "2026-12-04T00:18:23.612Z",
  "uptime": 67.1492766
}
```

### Resultado
✓ Resposta está em conformidade com o JSON Schema esperado

---

## Teste 2: POST /api/users/register - 201 Created

### Informações do Teste
- **Status**: ✓ PASSOU
- **Método HTTP**: `POST`
- **Endpoint**: `/api/users/register`
- **Status Code Esperado**: 201
- **Status Code Obtido**: 201

### Requisição
```json
{
  "name": "Usuário Teste",
  "email": "teste@example.com",
  "password": "senha123"
}
```

### JSON Schema Esperado
```json
{
  "type": "object",
  "properties": {
    "id": {
      "type": "string"
    },
    "name": {
      "type": "string"
    },
    "email": {
      "type": "string"
    },
    "password": {
      "type": "string"
    },
    "createdAt": {
      "type": "string"
    }
  }
}
```

### Resposta Obtida
```json
{
  "id": "13f15ce0-af2f-4e8c-aab5-6ddf466ae2f0",
  "name": "Usuário Teste",
  "email": "teste@example.com"
}
```

### Resultado
✓ Resposta está em conformidade com o JSON Schema esperado

---

## Teste 3: POST /api/users/register - 400 Bad Request (Email duplicado)

### Informações do Teste
- **Status**: ✓ PASSOU
- **Método HTTP**: `POST`
- **Endpoint**: `/api/users/register`
- **Status Code Esperado**: 400
- **Status Code Obtido**: 400

### Requisição
```json
{
  "name": "Duplicado",
  "email": "joao@example.com",
  "password": "senha123"
}
```

### JSON Schema Esperado
```json
{
  "type": "object"
}
```

### Resposta Obtida
```json
{
  "error": "Email já cadastrado"
}
```

### Resultado
✓ Resposta está em conformidade com o JSON Schema esperado

---

## Teste 4: POST /api/users/login - 200 OK

### Informações do Teste
- **Status**: ✓ PASSOU
- **Método HTTP**: `POST`
- **Endpoint**: `/api/users/login`
- **Status Code Esperado**: 200
- **Status Code Obtido**: 200

### Requisição
```json
{
  "email": "joao@example.com",
  "password": "senha123"
}
```

### JSON Schema Esperado
```json
{
  "type": "object",
  "properties": {
    "token": {
      "type": "string"
    },
    "user": {
      "type": "object",
      "properties": {
        "id": {
          "type": "string"
        },
        "name": {
          "type": "string"
        },
        "email": {
          "type": "string"
        }
      }
    }
  }
}
```

### Resposta Obtida
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6InVzZXItMDAxIiwiZW1haWwiOiJqb2FvQGV4YW1wbGUuY29tIiwibmFtZSI6Ikpvw6NvIFNpbHZhIiwiaWF0IjoxNzk2MzQzNTAzLCJleHAiOjE3OTY0Mjk5MDN9.BJhXxktV3NCo4D7OkHu4REU9nsT1rqoMCOSxpVTRJXU",
  "user": {
    "id": "user-001",
    "name": "João Silva",
    "email": "joao@example.com"
  }
}
```

### Resultado
✓ Resposta está em conformidade com o JSON Schema esperado

---

## Teste 5: POST /api/users/login - 401 Unauthorized (Senha incorreta)

### Informações do Teste
- **Status**: ✓ PASSOU
- **Método HTTP**: `POST`
- **Endpoint**: `/api/users/login`
- **Status Code Esperado**: 401
- **Status Code Obtido**: 401

### Requisição
```json
{
  "email": "joao@example.com",
  "password": "senhaerrada"
}
```

### JSON Schema Esperado
```json
{
  "type": "object"
}
```

### Resposta Obtida
```json
{
  "error": "Email ou senha incorretos"
}
```

### Resultado
✓ Resposta está em conformidade com o JSON Schema esperado

---

## Teste 6: GET /api/users - 200 OK (Com autenticação)

### Informações do Teste
- **Status**: ✓ PASSOU
- **Método HTTP**: `GET`
- **Endpoint**: `/api/users`
- **Status Code Esperado**: 200
- **Status Code Obtido**: 200

### Requisição
Nenhum corpo de requisição

### JSON Schema Esperado
```json
{
  "type": "array",
  "items": {
    "type": "object",
    "properties": {
      "id": {
        "type": "string"
      },
      "name": {
        "type": "string"
      },
      "email": {
        "type": "string"
      },
      "createdAt": {
        "type": "string"
      }
    }
  }
}
```

### Resposta Obtida
```json
[
  {
    "id": "user-001",
    "name": "João Silva",
    "email": "joao@example.com",
    "createdAt": "2026-12-04T00:18:23.775Z"
  },
  {
    "id": "user-002",
    "name": "Maria Santos",
    "email": "maria@example.com",
    "createdAt": "2026-12-04T00:18:23.775Z"
  },
  {
    "id": "user-003",
    "name": "Pedro Oliveira",
    "email": "pedro@example.com",
    "createdAt": "2026-12-04T00:18:23.775Z"
  },
  {
    "id": "13f15ce0-af2f-4e8c-aab5-6ddf466ae2f0",
    "name": "Usuário Teste",
    "email": "teste@example.com",
    "createdAt": "2026-12-04T00:18:23.778Z"
  }
]
```

### Resultado
✓ Resposta está em conformidade com o JSON Schema esperado

---

## Teste 7: GET /api/users - 401 Unauthorized (Sem token)

### Informações do Teste
- **Status**: ✓ PASSOU
- **Método HTTP**: `GET`
- **Endpoint**: `/api/users`
- **Status Code Esperado**: 401
- **Status Code Obtido**: 401

### Requisição
Nenhum corpo de requisição

### JSON Schema Esperado
```json
{
  "type": "object"
}
```

### Resposta Obtida
```json
{
  "error": "Token não fornecido"
}
```

### Resultado
✓ Resposta está em conformidade com o JSON Schema esperado

---

## Teste 8: GET /api/users/{id} - 200 OK

### Informações do Teste
- **Status**: ✓ PASSOU
- **Método HTTP**: `GET`
- **Endpoint**: `/api/users/user-001`
- **Status Code Esperado**: 200
- **Status Code Obtido**: 200

### Requisição
Nenhum corpo de requisição

### JSON Schema Esperado
```json
{
  "type": "object",
  "properties": {
    "id": {
      "type": "string"
    },
    "name": {
      "type": "string"
    },
    "email": {
      "type": "string"
    },
    "password": {
      "type": "string"
    },
    "createdAt": {
      "type": "string"
    }
  }
}
```

### Resposta Obtida
```json
{
  "id": "user-001",
  "name": "João Silva",
  "email": "joao@example.com",
  "createdAt": "2026-12-04T00:18:23.775Z"
}
```

### Resultado
✓ Resposta está em conformidade com o JSON Schema esperado

---

## Teste 9: GET /api/users/{id} - 404 Not Found

### Informações do Teste
- **Status**: ✓ PASSOU
- **Método HTTP**: `GET`
- **Endpoint**: `/api/users/user-inexistente`
- **Status Code Esperado**: 404
- **Status Code Obtido**: 404

### Requisição
Nenhum corpo de requisição

### JSON Schema Esperado
```json
{
  "type": "object"
}
```

### Resposta Obtida
```json
{
  "error": "Usuário não encontrado"
}
```

### Resultado
✓ Resposta está em conformidade com o JSON Schema esperado

---

## Teste 10: GET /api/products - 200 OK

### Informações do Teste
- **Status**: ✓ PASSOU
- **Método HTTP**: `GET`
- **Endpoint**: `/api/products`
- **Status Code Esperado**: 200
- **Status Code Obtido**: 200

### Requisição
Nenhum corpo de requisição

### JSON Schema Esperado
```json
{
  "type": "array",
  "items": {
    "type": "object",
    "properties": {
      "id": {
        "type": "string"
      },
      "name": {
        "type": "string"
      },
      "description": {
        "type": "string"
      },
      "price": {
        "type": "number"
      },
      "stock": {
        "type": "integer"
      }
    }
  }
}
```

### Resposta Obtida
```json
[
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
  {
    "id": "prod-003",
    "name": "Teclado Mecânico",
    "description": "Teclado mecânico RGB",
    "price": 350,
    "stock": 25
  },
  {
    "id": "prod-004",
    "name": "Monitor 27 polegadas",
    "description": "Monitor Full HD com 144Hz",
    "price": 1200,
    "stock": 10
  },
  {
    "id": "prod-005",
    "name": "Webcam Full HD",
    "description": "Webcam com autofoco",
    "price": 220,
    "stock": 30
  },
  {
    "id": "prod-006",
    "name": "Headset Gamer",
    "description": "Headset com som 7.1 surround",
    "price": 320,
    "stock": 20
  }
]
```

### Resultado
✓ Resposta está em conformidade com o JSON Schema esperado

---

## Teste 11: GET /api/products/{id} - 200 OK

### Informações do Teste
- **Status**: ✓ PASSOU
- **Método HTTP**: `GET`
- **Endpoint**: `/api/products/prod-001`
- **Status Code Esperado**: 200
- **Status Code Obtido**: 200

### Requisição
Nenhum corpo de requisição

### JSON Schema Esperado
```json
{
  "type": "object",
  "properties": {
    "id": {
      "type": "string"
    },
    "name": {
      "type": "string"
    },
    "description": {
      "type": "string"
    },
    "price": {
      "type": "number"
    },
    "stock": {
      "type": "integer"
    }
  }
}
```

### Resposta Obtida
```json
{
  "id": "prod-001",
  "name": "Notebook Dell",
  "description": "Notebook com processador Intel i7",
  "price": 2500,
  "stock": 15
}
```

### Resultado
✓ Resposta está em conformidade com o JSON Schema esperado

---

## Teste 12: GET /api/products/{id} - 404 Not Found

### Informações do Teste
- **Status**: ✓ PASSOU
- **Método HTTP**: `GET`
- **Endpoint**: `/api/products/prod-inexistente`
- **Status Code Esperado**: 404
- **Status Code Obtido**: 404

### Requisição
Nenhum corpo de requisição

### JSON Schema Esperado
```json
{
  "type": "object"
}
```

### Resposta Obtida
```json
{
  "error": "Produto não encontrado"
}
```

### Resultado
✓ Resposta está em conformidade com o JSON Schema esperado

---

## Teste 13: POST /api/purchases - 201 Created

### Informações do Teste
- **Status**: ✓ PASSOU
- **Método HTTP**: `POST`
- **Endpoint**: `/api/purchases`
- **Status Code Esperado**: 201
- **Status Code Obtido**: 201

### Requisição
```json
{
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
  ]
}
```

### JSON Schema Esperado
```json
{
  "type": "object",
  "properties": {
    "id": {
      "type": "string"
    },
    "userId": {
      "type": "string"
    },
    "items": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "productId": {
            "type": "string"
          },
          "quantity": {
            "type": "integer"
          },
          "price": {
            "type": "number"
          }
        }
      }
    },
    "totalPrice": {
      "type": "number"
    },
    "status": {
      "type": "string"
    },
    "createdAt": {
      "type": "string"
    }
  }
}
```

### Resposta Obtida
```json
{
  "id": "f371d7e9-3489-4da9-8ef9-49f91f8b4566",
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
```

### Resultado
✓ Resposta está em conformidade com o JSON Schema esperado

---

## Teste 14: POST /api/purchases - 400 Bad Request (Estoque insuficiente)

### Informações do Teste
- **Status**: ✓ PASSOU
- **Método HTTP**: `POST`
- **Endpoint**: `/api/purchases`
- **Status Code Esperado**: 400
- **Status Code Obtido**: 400

### Requisição
```json
{
  "items": [
    {
      "productId": "prod-001",
      "quantity": 100,
      "price": 2500
    }
  ]
}
```

### JSON Schema Esperado
```json
{
  "type": "object"
}
```

### Resposta Obtida
```json
{
  "error": "Estoque insuficiente para Notebook Dell"
}
```

### Resultado
✓ Resposta está em conformidade com o JSON Schema esperado

---

## Teste 15: GET /api/purchases - 200 OK

### Informações do Teste
- **Status**: ✓ PASSOU
- **Método HTTP**: `GET`
- **Endpoint**: `/api/purchases`
- **Status Code Esperado**: 200
- **Status Code Obtido**: 200

### Requisição
Nenhum corpo de requisição

### JSON Schema Esperado
```json
{
  "type": "array",
  "items": {
    "type": "object",
    "properties": {
      "id": {
        "type": "string"
      },
      "userId": {
        "type": "string"
      },
      "items": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "productId": {
              "type": "string"
            },
            "quantity": {
              "type": "integer"
            },
            "price": {
              "type": "number"
            }
          }
        }
      },
      "totalPrice": {
        "type": "number"
      },
      "status": {
        "type": "string"
      },
      "createdAt": {
        "type": "string"
      }
    }
  }
}
```

### Resposta Obtida
```json
[
  {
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
    "createdAt": "2024-11-25T00:00:00.000Z"
  },
  {
    "id": "f371d7e9-3489-4da9-8ef9-49f91f8b4566",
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
    "createdAt": "2026-12-04T00:18:23.815Z"
  }
]
```

### Resultado
✓ Resposta está em conformidade com o JSON Schema esperado

---

## Teste 16: GET /api/purchases/{id} - 200 OK

### Informações do Teste
- **Status**: ✓ PASSOU
- **Método HTTP**: `GET`
- **Endpoint**: `/api/purchases/f371d7e9-3489-4da9-8ef9-49f91f8b4566`
- **Status Code Esperado**: 200
- **Status Code Obtido**: 200

### Requisição
Nenhum corpo de requisição

### JSON Schema Esperado
```json
{
  "type": "object",
  "properties": {
    "id": {
      "type": "string"
    },
    "userId": {
      "type": "string"
    },
    "items": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "productId": {
            "type": "string"
          },
          "quantity": {
            "type": "integer"
          },
          "price": {
            "type": "number"
          }
        }
      }
    },
    "totalPrice": {
      "type": "number"
    },
    "status": {
      "type": "string"
    },
    "createdAt": {
      "type": "string"
    }
  }
}
```

### Resposta Obtida
```json
{
  "id": "f371d7e9-3489-4da9-8ef9-49f91f8b4566",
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
  "createdAt": "2026-12-04T00:18:23.815Z"
}
```

### Resultado
✓ Resposta está em conformidade com o JSON Schema esperado

---

## Teste 17: GET /api/purchases/{id} - 404 Not Found

### Informações do Teste
- **Status**: ✓ PASSOU
- **Método HTTP**: `GET`
- **Endpoint**: `/api/purchases/purchase-inexistente`
- **Status Code Esperado**: 404
- **Status Code Obtido**: 404

### Requisição
Nenhum corpo de requisição

### JSON Schema Esperado
```json
{
  "type": "object"
}
```

### Resposta Obtida
```json
{
  "error": "Compra não encontrada"
}
```

### Resultado
✓ Resposta está em conformidade com o JSON Schema esperado

---

## Teste 18: GET /api/purchases/{id} - 403 Forbidden (Compra de outro usuário)

### Informações do Teste
- **Status**: ✓ PASSOU
- **Método HTTP**: `GET`
- **Endpoint**: `/api/purchases/purchase-001`
- **Status Code Esperado**: 403
- **Status Code Obtido**: 403

### Requisição
Nenhum corpo de requisição

### JSON Schema Esperado
```json
{
  "type": "object"
}
```

### Resposta Obtida
```json
{
  "error": "Você não tem permissão para acessar esta compra"
}
```

### Resultado
✓ Resposta está em conformidade com o JSON Schema esperado

---

## Teste 19: POST /api/purchases - 401 Unauthorized (Sem token)

### Informações do Teste
- **Status**: ✓ PASSOU
- **Método HTTP**: `POST`
- **Endpoint**: `/api/purchases`
- **Status Code Esperado**: 401
- **Status Code Obtido**: 401

### Requisição
```json
{
  "items": [
    {
      "productId": "prod-001",
      "quantity": 1,
      "price": 2500
    }
  ]
}
```

### JSON Schema Esperado
```json
{
  "type": "object"
}
```

### Resposta Obtida
```json
{
  "error": "Token não fornecido"
}
```

### Resultado
✓ Resposta está em conformidade com o JSON Schema esperado

---

## Teste 20: GET /api/purchases - 401 Unauthorized (Sem token)

### Informações do Teste
- **Status**: ✓ PASSOU
- **Método HTTP**: `GET`
- **Endpoint**: `/api/purchases`
- **Status Code Esperado**: 401
- **Status Code Obtido**: 401

### Requisição
Nenhum corpo de requisição

### JSON Schema Esperado
```json
{
  "type": "object"
}
```

### Resposta Obtida
```json
{
  "error": "Token não fornecido"
}
```

### Resultado
✓ Resposta está em conformidade com o JSON Schema esperado

---

## Conclusão

✓ **TODOS OS TESTES PASSARAM COM SUCESSO!**
A API está em conformidade total com o JSON Schema definido no Swagger.

---
*Relatório gerado automaticamente em 03/12/2026, 21:18:23*
