# Relatório de Testes - API de Compras
## Validação de Conformidade com JSON Schema do Swagger

**Data do Teste**: 03/12/2026 às 20:34:53  
**URL da API**: http://localhost:3000  
**Documentação Swagger**: http://localhost:3000/api/docs

---

## Resumo Executivo

### Métricas Gerais
| Métrica | Valor |
|---------|-------|
| **Total de Testes** | 19 |
| **Testes Passados** | 16 ✓ |
| **Testes Falhados** | 3 ✗ |
| **Taxa de Sucesso** | 84.21% |

### Resultado
A API de Compras apresenta uma taxa de sucesso de **84.21%** na validação contra o JSON Schema. Existem **3 discrepâncias** identificadas em operações de listagem que retornam arrays, onde a API encapsula os arrays em um objeto wrapper com metadados adicionais.

---

## Testes da API de Compras

### 1. POST /api/purchases - Criar Nova Compra (201 Created)

#### ✓ PASSOU

**Requisição:**
```http
POST /api/purchases HTTP/1.1
Content-Type: application/json
Authorization: Bearer <JWT_TOKEN>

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

**JSON Schema Esperado (Swagger):**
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

**Resposta Obtida (201):**
```json
{
  "message": "Compra realizada com sucesso",
  "purchase": {
    "id": "365a0f3b-a2ac-4a72-a639-913697ef62ea",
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

**Resultado:** ✓ Conforme  
**Observações:**
- Status code correto (201)
- Resposta encapsula a compra em um objeto `purchase`
- Todos os campos obrigatórios presentes
- Tipos de dados corretos
- Total calculado corretamente: 2500 + (85 × 2) = 2670
- Status automaticamente definido como "completed"

---

### 2. POST /api/purchases - Validação de Estoque Insuficiente (400 Bad Request)

#### ✓ PASSOU

**Requisição:**
```http
POST /api/purchases HTTP/1.1
Content-Type: application/json
Authorization: Bearer <JWT_TOKEN>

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

**JSON Schema Esperado:**
```json
{
  "type": "object"
}
```

**Resposta Obtida (400):**
```json
{
  "error": "Estoque insuficiente para Notebook Dell"
}
```

**Resultado:** ✓ Conforme  
**Observações:**
- Status code correto (400)
- Mensagem de erro clara e descritiva
- Identifica o produto sem estoque
- Validação de estoque funcionando corretamente

---

### 3. GET /api/purchases - Listar Compras do Usuário (200 OK)

#### ✗ FALHOU - DISCREPÂNCIA ENCONTRADA

**Requisição:**
```http
GET /api/purchases HTTP/1.1
Authorization: Bearer <JWT_TOKEN>
```

**JSON Schema Esperado (Swagger):**
```json
{
  "type": "array",
  "items": {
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
}
```

**Resposta Obtida (200):**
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
      "id": "365a0f3b-a2ac-4a72-a639-913697ef62ea",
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
      "createdAt": "2026-12-03T23:34:53.512Z"
    }
  ]
}
```

**Resultado:** ✗ Não Conforme  
**Erro Identificado:**
- Schema esperado: **array** (tipo raiz)
- Schema obtido: **objeto** (tipo raiz) com propriedades `message`, `total` e `purchases`
- O JSON Schema do Swagger define que a resposta deve ser um array direto
- A API retorna um objeto wrapper com metadados (`message`, `total`)

**Recomendação:**
Atualizar o JSON Schema no Swagger ou alterar a resposta da API para retornar um array direto, conforme esperado:
```json
[
  {
    "id": "purchase-001",
    "userId": "user-001",
    // ... dados da compra
  },
  {
    "id": "365a0f3b-a2ac-4a72-a639-913697ef62ea",
    "userId": "user-001",
    // ... dados da compra
  }
]
```

---

### 4. GET /api/purchases/{id} - Obter Compra Específica (200 OK)

#### ✓ PASSOU

**Requisição:**
```http
GET /api/purchases/purchase-001 HTTP/1.1
Authorization: Bearer <JWT_TOKEN>
```

**JSON Schema Esperado:**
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
    "status": { "type": "string" },
    "createdAt": { "type": "string" }
  }
}
```

**Resposta Obtida (200):**
```json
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
}
```

**Resultado:** ✓ Conforme  
**Observações:**
- Status code correto (200)
- Resposta é um objeto direto (não encapsulado)
- Todos os campos presentes e com tipos corretos
- Dados da compra íntegros

---

### 5. GET /api/purchases/{id} - Compra Não Encontrada (404 Not Found)

#### ✓ PASSOU

**Requisição:**
```http
GET /api/purchases/purchase-inexistente HTTP/1.1
Authorization: Bearer <JWT_TOKEN>
```

**JSON Schema Esperado:**
```json
{
  "type": "object"
}
```

**Resposta Obtida (404):**
```json
{
  "error": "Compra não encontrada"
}
```

**Resultado:** ✓ Conforme  
**Observações:**
- Status code correto (404)
- Mensagem de erro apropriada
- Validação de ID funcionando

---

### 6. GET /api/purchases/{id} - Acesso Negado a Compra de Outro Usuário (403 Forbidden)

#### ✓ PASSOU

**Requisição:**
```http
GET /api/purchases/purchase-001 HTTP/1.1
Authorization: Bearer <JWT_TOKEN_DE_OUTRO_USUARIO>
```

**JSON Schema Esperado:**
```json
{
  "type": "object"
}
```

**Resposta Obtida (403):**
```json
{
  "error": "Você não tem permissão para acessar esta compra"
}
```

**Resultado:** ✓ Conforme  
**Observações:**
- Status code correto (403)
- Validação de autorização funcionando corretamente
- Usuário não consegue acessar compras de outros usuários
- Segurança implementada adequadamente

---

### 7. POST /api/purchases - Sem Autenticação (401 Unauthorized)

#### ✓ PASSOU

**Requisição:**
```http
POST /api/purchases HTTP/1.1
Content-Type: application/json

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

**JSON Schema Esperado:**
```json
{
  "type": "object"
}
```

**Resposta Obtida (401):**
```json
{
  "error": "Token não fornecido"
}
```

**Resultado:** ✓ Conforme  
**Observações:**
- Status code correto (401)
- Autenticação obrigatória funcionando
- Mensagem de erro clara

---

### 8. GET /api/purchases - Sem Autenticação (401 Unauthorized)

#### ✓ PASSOU

**Requisição:**
```http
GET /api/purchases HTTP/1.1
```

**JSON Schema Esperado:**
```json
{
  "type": "object"
}
```

**Resposta Obtida (401):**
```json
{
  "error": "Token não fornecido"
}
```

**Resultado:** ✓ Conforme  
**Observações:**
- Status code correto (401)
- Autenticação obrigatória funcionando
- Mensagem de erro consistente

---

## Problemas Identificados

### Problema 1: Inconsistência de Encapsulamento (3 instâncias)

**Operações Afetadas:**
1. `GET /api/users` - Retorna objeto wrapper ao invés de array
2. `GET /api/products` - Retorna objeto wrapper ao invés de array
3. `GET /api/purchases` - Retorna objeto wrapper ao invés de array

**Descrição:**
O Swagger define que estas operações devem retornar arrays diretamente, mas a API retorna objetos contendo:
- `message`: mensagem descritiva
- `total`: quantidade de itens
- Propriedade específica (users/products/purchases): array dos itens

**Exemplo da Resposta Atual:**
```json
{
  "message": "Compras do usuário listadas com sucesso",
  "total": 2,
  "purchases": [...]
}
```

**Exemplo da Resposta Esperada (conforme Swagger):**
```json
[...]
```

**Impacto:**
- Clientes esperando um array raiz recebem um objeto
- Requer validação JSON Schema mais complexa no cliente
- Incapacidade de usar operações de array diretas sem desempacotamento

**Soluções Possíveis:**

1. **Opção A - Atualizar a API (Recomendado)**
   - Modificar os controllers para retornar arrays diretos
   - Manter metadados em headers HTTP (X-Total-Count)
   - Exemplo: Usar `res.set('X-Total-Count', total)` no lugar de enviar no body

2. **Opção B - Atualizar o Swagger**
   - Modificar o JSON Schema no Swagger para refletir a realidade
   - Definir responses como objeto wrapper
   - Manter consistência com outras operações

---

## Resumo de Conformidade das Operações

| Operação | Status Code | JSON Schema | Resultado | Observações |
|----------|-------------|------------|-----------|-------------|
| POST /api/purchases | 201 | ✓ Conforme | ✓ PASSOU | Criação de compra funciona corretamente |
| POST /api/purchases (Estoque) | 400 | ✓ Conforme | ✓ PASSOU | Validação de estoque funcionando |
| GET /api/purchases | 200 | ✗ Não Conforme | ✗ FALHOU | Array esperado, objeto wrapper obtido |
| GET /api/purchases/{id} | 200 | ✓ Conforme | ✓ PASSOU | Busca individual conforme especificação |
| GET /api/purchases/{id} | 404 | ✓ Conforme | ✓ PASSOU | Tratamento de não encontrado correto |
| GET /api/purchases/{id} | 403 | ✓ Conforme | ✓ PASSOU | Autorização implementada corretamente |
| POST /api/purchases (401) | 401 | ✓ Conforme | ✓ PASSOU | Autenticação obrigatória funcionando |
| GET /api/purchases (401) | 401 | ✓ Conforme | ✓ PASSOU | Autenticação obrigatória funcionando |

---

## Recomendações

### Prioridade Alta
1. **Resolver inconsistência de encapsulamento** nas operações de listagem (GET /api/users, /api/products, /api/purchases)
   - Decidir entre atualizar API ou Swagger
   - Garantir consistência em todas as operações de listagem

### Prioridade Média
2. **Adicionar validações adicionais**
   - Validar se `price` nos items corresponde ao preço atual do produto
   - Implementar limite de items por compra
   - Validar campos obrigatórios na requisição

3. **Melhorar documentação**
   - Documentar o formato de resposta real no Swagger
   - Adicionar exemplos de resposta em cada operação
   - Detalhar regras de negócio na documentação

### Prioridade Baixa
4. **Implementações futuras**
   - Adicionar filtros e paginação no GET /api/purchases
   - Implementar status de compra (pending, processing, completed, cancelled)
   - Adicionar endpoint de atualização de compra
   - Adicionar endpoint de cancelamento de compra

---

## Conclusão

A API de Compras apresenta uma **taxa de sucesso de 84.21%** na validação contra o JSON Schema. As principais operações funcionam corretamente, com tratamento apropriado de erros e validações de segurança implementadas.

O único problema identificado é a **inconsistência de encapsulamento** nas operações de listagem, onde a API retorna um objeto wrapper contendo metadados enquanto o Swagger especifica um array direto. Isto afeta 3 testes e pode ser resolvido com uma pequena refatoração ou atualização da documentação Swagger.

**Recomendação Final:** A API está pronta para uso em ambiente de desenvolvimento, mas deve-se resolver a inconsistência identificada antes de considerar para ambiente de produção.

---

## Anexos

### A. Dados de Teste Utilizados

**Usuários de Teste:**
- João Silva (user-001): joao@example.com / senha123
- Maria Santos (user-002): maria@example.com / senha456
- Pedro Oliveira (user-003): pedro@example.com / senha789

**Produtos de Teste:**
- prod-001: Notebook Dell - R$ 2.500,00
- prod-002: Mouse Logitech - R$ 85,00
- prod-003: Teclado Mecânico - R$ 350,00
- prod-004: Monitor 27" - R$ 1.200,00
- prod-005: Webcam Full HD - R$ 220,00
- prod-006: Headset Gamer - R$ 320,00

**Compras de Teste:**
- purchase-001: João Silva - 2 itens - Total: R$ 2.670,00
- purchase-002: Maria Santos - 2 itens - Total: R$ 570,00
- purchase-003: Pedro Oliveira - 2 itens - Total: R$ 1.520,00

### B. Variáveis de Ambiente

```
API_URL=http://localhost:3000
JWT_SECRET=sua_chave_secreta_super_segura_123
NODE_ENV=development
```

### C. Arquivos Gerados

- `test_json_schema_validation.js` - Script de testes
- `tests_report.md` - Relatório completo
- `RELATORIO_TESTES_API_COMPRAS.md` - Este documento

---

**Relatório gerado em:** 03/12/2026 às 20:34:53  
**Próxima execução recomendada:** Após implementação das correções  
**Contato:** Equipe de QA
