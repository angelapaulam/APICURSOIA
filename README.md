# API de Compras

## Título
**API REST para Controle de Compras com Autenticação JWT**

## Descrição
API desenvolvida em Node.js com Express para gerenciar compras online. A aplicação permite que usuários se registrem, façam login, visualizem produtos disponíveis e realizem compras. Implementa autenticação segura com JWT e utiliza um banco de dados em memória para facilitar o uso e teste.

### Recursos Principais
- ✅ Autenticação com JWT
- ✅ Cadastro e login de usuários
- ✅ Catálogo de produtos
- ✅ Realização de compras
- ✅ Controle de estoque
- ✅ Logs estruturados por camada
- ✅ Documentação Swagger interativa
- ✅ Health check endpoint
- ✅ Arquitetura em camadas (Controllers, Services, Repositories, Models)

## Como Instalar

### Pré-requisitos
- Node.js (v14 ou superior)
- npm ou yarn

### Passos de Instalação

1. Clone ou acesse o diretório do projeto:
```bash
cd "Curso API IA"
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor:
```bash
npm start
```

Ou para desenvolvimento com reinicialização automática:
```bash
npm run dev
```

O servidor iniciará na porta `3000` por padrão.

## Testes de performance com K6

Execute o teste somente em uma instância isolada: ele cadastra usuários e
realiza uma compra por usuário virtual, consumindo o estoque. Reinicie a API
antes de cada execução para restaurar os dados em memória.

Com o K6 instalado, inicie a API e, em outro terminal PowerShell, execute:

```powershell
New-Item -ItemType Directory -Force -Path k6\reports
k6 run k6\performance.js
```

Por padrão o teste usa `http://127.0.0.1:3000`. Para outra instância isolada,
defina `$env:K6_BASE_URL` antes de executar o K6. O teste sobe para 50 usuários
em 5 segundos e os mantém por 30 segundos. Cada operação exige p95 inferior
a 200 ms, ao menos 50 requisições e nenhuma falha HTTP. O cadastro e a compra
são executados uma vez por usuário; as demais operações são repetidas.

O relatório HTML e o resumo JSON são gravados em `k6/reports/`, pasta ignorada
pelo Git. O teste falha se os limites ou as verificações de resposta não forem
atingidos.

## Endpoints

### Health Check
- **GET** `/health` - Verificar saúde da API
  - Sem autenticação
  - Retorna status, timestamp e uptime

### Autenticação e Usuários

#### Registrar Usuário
- **POST** `/api/users/register`
- **Sem autenticação**
- Body:
```json
{
  "name": "João Silva",
  "email": "joao@example.com",
  "password": "senha123"
}
```
- Retorna: Dados do usuário criado

#### Login de Usuário
- **POST** `/api/users/login`
- **Sem autenticação**
- Body:
```json
{
  "email": "joao@example.com",
  "password": "senha123"
}
```
- Retorna: Token JWT e dados do usuário
- **Importante**: Use o token retornado no header `Authorization: Bearer <token>`

#### Listar Todos os Usuários
- **GET** `/api/users`
- **Requer autenticação JWT**
- Retorna: Lista de todos os usuários

#### Obter Usuário Específico
- **GET** `/api/users/:id`
- **Requer autenticação JWT**
- Parâmetro: ID do usuário
- Retorna: Dados do usuário

### Produtos

#### Listar Todos os Produtos
- **GET** `/api/products`
- **Sem autenticação**
- Retorna: Lista de todos os produtos com preços e estoque

#### Obter Produto Específico
- **GET** `/api/products/:id`
- **Sem autenticação**
- Parâmetro: ID do produto
- Retorna: Dados detalhados do produto

### Compras

#### Criar Nova Compra
- **POST** `/api/purchases`
- **Requer autenticação JWT**
- Body:
```json
{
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
}
```
- Retorna: Dados da compra criada
- **Nota**: O estoque é decrementado automaticamente

#### Listar Compras do Usuário
- **GET** `/api/purchases`
- **Requer autenticação JWT**
- Retorna: Lista de compras do usuário autenticado

#### Obter Compra Específica
- **GET** `/api/purchases/:id`
- **Requer autenticação JWT**
- Parâmetro: ID da compra
- Retorna: Dados da compra
- **Nota**: Usuário só pode ver suas próprias compras

#### Listar Todas as Compras (Admin)
- **GET** `/api/purchases/admin/all`
- **Requer autenticação JWT**
- Retorna: Lista de todas as compras do sistema

## Dados de Teste

### Usuários de Teste
Já carregados no banco de dados em memória ao iniciar:

1. **João Silva**
   - Email: `joao@example.com`
   - Senha: `senha123`
   - ID: `user-001`

2. **Maria Santos**
   - Email: `maria@example.com`
   - Senha: `senha456`
   - ID: `user-002`

3. **Pedro Oliveira**
   - Email: `pedro@example.com`
   - Senha: `senha789`
   - ID: `user-003`

### Produtos de Teste
1. **Notebook Dell** (prod-001) - R$ 2.500,00 - Estoque: 15
2. **Mouse Logitech** (prod-002) - R$ 85,00 - Estoque: 50
3. **Teclado Mecânico** (prod-003) - R$ 350,00 - Estoque: 25
4. **Monitor 27 polegadas** (prod-004) - R$ 1.200,00 - Estoque: 10
5. **Webcam Full HD** (prod-005) - R$ 220,00 - Estoque: 30
6. **Headset Gamer** (prod-006) - R$ 320,00 - Estoque: 20

### Compras de Teste
1. **purchase-001** - João Silva - Notebook + 2 Mouses (Concluída)
2. **purchase-002** - Maria Santos - Teclado + Webcam (Concluída)
3. **purchase-003** - Pedro Oliveira - Monitor + Headset (Pendente)

## URLs Importantes

### Desenvolvimento Local
- **API Principal**: http://localhost:3000
- **Documentação Swagger**: http://localhost:3000/api/docs
- **Health Check**: http://localhost:3000/health

### Endpoints Base
- **Usuários**: http://localhost:3000/api/users
- **Produtos**: http://localhost:3000/api/products
- **Compras**: http://localhost:3000/api/purchases

## Fluxo de Uso Recomendado

### 1. Verificar Saúde da API
```bash
curl http://localhost:3000/health
```

### 2. Fazer Login
```bash
curl -X POST http://localhost:3000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "joao@example.com",
    "password": "senha123"
  }'
```

### 3. Usar o Token Retornado
Copie o token da resposta e use em todas as requisições protegidas:
```bash
curl http://localhost:3000/api/users \
  -H "Authorization: Bearer <SEU_TOKEN_AQUI>"
```

### 4. Listar Produtos (Sem Autenticação)
```bash
curl http://localhost:3000/api/products
```

### 5. Fazer uma Compra
```bash
curl -X POST http://localhost:3000/api/purchases \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <SEU_TOKEN_AQUI>" \
  -d '{
    "items": [
      {"productId": "prod-001", "quantity": 1, "price": 2500.00},
      {"productId": "prod-002", "quantity": 2, "price": 85.00}
    ]
  }'
```

## Estrutura do Projeto

```
src/
├── config.js                 # Configurações e Logger
├── server.js                 # Servidor principal
├── swagger.js                # Documentação Swagger
├── controllers/              # Camada de Controllers
│   ├── userController.js
│   ├── productController.js
│   └── purchaseController.js
├── services/                 # Camada de Services (Lógica de Negócio)
│   ├── AuthService.js
│   ├── UserService.js
│   ├── ProductService.js
│   └── PurchaseService.js
├── repositories/             # Camada de Repositories (Acesso a Dados)
│   ├── UserRepository.js
│   ├── ProductRepository.js
│   └── PurchaseRepository.js
├── models/                   # Camada de Models (Validação e Estrutura)
│   ├── User.js
│   ├── Product.js
│   └── Purchase.js
├── middlewares/              # Middlewares
│   ├── authMiddleware.js
│   └── loggingMiddleware.js
└── database/                 # Banco de Dados
    └── memory.js             # Banco em Memória
```

### Descrição das Camadas

1. **Controllers** - Recebe requisições HTTP, valida entrada e retorna respostas
2. **Services** - Contém a lógica de negócio e coordena operações
3. **Repositories** - Acessa o banco de dados (neste caso, memória)
4. **Models** - Define estruturas de dados e validações
5. **Middlewares** - Processam requisições antes de chegarem aos controllers
6. **Database** - Gerencia o armazenamento de dados

## Sistema de Logging

A API registra eventos em diferentes camadas:

- **[Server]** - Eventos do servidor (inicialização, rotas, erros)
- **[HTTP]** - Requisições HTTP (método, rota, status, duração)
- **[UserController/ProductController/PurchaseController]** - Eventos dos controllers
- **[UserService/ProductService/PurchaseService/AuthService]** - Eventos dos serviços
- **[UserRepository/ProductRepository/PurchaseRepository]** - Eventos de acesso a dados
- **[AuthMiddleware]** - Eventos de autenticação
- **[DATABASE]** - Eventos de inicialização do banco de dados

Exemplo de log:
```
[2024-11-27T22:30:15.123Z] [Server] Servidor iniciado na porta 3000
[2024-11-27T22:30:16.456Z] [HTTP] POST /api/users/login - Status: 200 - 45ms
[2024-11-27T22:30:16.457Z] [AuthService] Gerando token para usuário: joao@example.com
```

## Autenticação JWT

A API utiliza JWT (JSON Web Tokens) para autenticação:

- **Chave Secreta**: `sua_chave_secreta_super_segura_123` (padrão)
- **Expiração**: 24 horas
- **Header**: `Authorization: Bearer <token>`

Para alterar a chave secreta, defina a variável de ambiente:
```bash
export JWT_SECRET=sua_chave_nova
npm start
```

## Validações e Regras de Negócio

### Usuários
- Nome: Obrigatório, não vazio
- Email: Obrigatório, formato válido, único
- Senha: Obrigatório, mínimo 6 caracteres

### Produtos
- Nome: Obrigatório
- Preço: Obrigatório, maior que zero
- Estoque: Obrigatório, não negativo

### Compras
- Usuário: Obrigatório e autenticado
- Items: Array não vazio com pelo menos um item
- Cada item: productId, quantity > 0, price > 0
- Estoque: Verificado antes de criar compra
- Status automático: "completed" ao criar

## Notas Finais

### Importante ⚠️
1. Este é um banco de dados **em memória** - os dados são perdidos ao reiniciar o servidor
2. As senhas não são criptografadas (apenas comparação direta) - em produção, usar bcrypt
3. Não há validação de roles/permissões de admin - implementar conforme necessário
4. CORS não está configurado - adicionar se necessário para frontend separado

### Melhorias Futuras Sugeridas
- [ ] Implementar testes automatizados (unit e integração)
- [ ] Adicionar criptografia de senhas com bcrypt
- [ ] Implementar sistema de roles e permissões
- [ ] Adicionar validação de CORS
- [ ] Implementar rate limiting
- [ ] Adicionar paginação de resultados
- [ ] Implementar banco de dados persistente (MongoDB, PostgreSQL, etc)
- [ ] Adicionar filtros e busca avançada de produtos
- [ ] Implementar sistema de cupons/desconto
- [ ] Adicionar histórico e auditoria de operações

### Troubleshooting

**Porta já em uso:**
```bash
npm start -- --port 3001
```

**Erro de módulo não encontrado:**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Token expirado:**
Faça login novamente para obter um novo token

## Suporte
Para dúvidas ou problemas, consulte a documentação Swagger em: http://localhost:3000/api/docs

---
**Versão**: 1.0.0  
**Última atualização**: 2024-11-27  
**Desenvolvido com**: Express.js, JWT, Node.js
