// Documentação Swagger em JSON

const swaggerSpec = {
  openapi: '3.0.0',
  info: {
    title: 'API de Compras',
    description: 'API REST para controle de compras com autenticação JWT',
    version: '1.0.0',
    contact: {
      name: 'Suporte'
    }
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Servidor de desenvolvimento'
    }
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT'
      }
    },
    schemas: {
      User: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          name: { type: 'string' },
          email: { type: 'string' },
          password: { type: 'string' },
          createdAt: { type: 'string', format: 'date-time' }
        }
      },
      Product: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          name: { type: 'string' },
          description: { type: 'string' },
          price: { type: 'number' },
          stock: { type: 'integer' }
        }
      },
      Purchase: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          userId: { type: 'string' },
          items: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                productId: { type: 'string' },
                quantity: { type: 'integer' },
                price: { type: 'number' }
              }
            }
          },
          totalPrice: { type: 'number' },
          status: { type: 'string', enum: ['pending', 'completed'] },
          createdAt: { type: 'string', format: 'date-time' }
        }
      }
    }
  },
  paths: {
    '/health': {
      get: {
        summary: 'Verificar saúde da API',
        tags: ['Health'],
        responses: {
          '200': {
            description: 'API está funcionando'
          }
        }
      }
    },
    '/api/users/register': {
      post: {
        summary: 'Registrar novo usuário',
        tags: ['Usuários'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  name: { type: 'string' },
                  email: { type: 'string' },
                  password: { type: 'string' }
                },
                required: ['name', 'email', 'password']
              }
            }
          }
        },
        responses: {
          '201': {
            description: 'Usuário registrado com sucesso'
          },
          '400': {
            description: 'Dados inválidos'
          }
        }
      }
    },
    '/api/users/login': {
      post: {
        summary: 'Login de usuário',
        tags: ['Usuários'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  email: { type: 'string' },
                  password: { type: 'string' }
                },
                required: ['email', 'password']
              }
            }
          }
        },
        responses: {
          '200': {
            description: 'Login bem-sucedido, retorna token JWT'
          },
          '401': {
            description: 'Email ou senha incorretos'
          }
        }
      }
    },
    '/api/users': {
      get: {
        summary: 'Listar todos os usuários',
        tags: ['Usuários'],
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Lista de usuários'
          },
          '401': {
            description: 'Não autorizado'
          }
        }
      }
    },
    '/api/users/{id}': {
      get: {
        summary: 'Obter usuário específico',
        tags: ['Usuários'],
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string' }
          }
        ],
        responses: {
          '200': {
            description: 'Dados do usuário'
          },
          '401': {
            description: 'Não autorizado'
          },
          '404': {
            description: 'Usuário não encontrado'
          }
        }
      }
    },
    '/api/products': {
      get: {
        summary: 'Listar todos os produtos',
        tags: ['Produtos'],
        responses: {
          '200': {
            description: 'Lista de produtos'
          }
        }
      }
    },
    '/api/products/{id}': {
      get: {
        summary: 'Obter produto específico',
        tags: ['Produtos'],
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string' }
          }
        ],
        responses: {
          '200': {
            description: 'Dados do produto'
          },
          '404': {
            description: 'Produto não encontrado'
          }
        }
      }
    },
    '/api/purchases': {
      post: {
        summary: 'Criar nova compra',
        tags: ['Compras'],
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  items: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        productId: { type: 'string' },
                        quantity: { type: 'integer' },
                        price: { type: 'number' }
                      }
                    }
                  }
                },
                required: ['items']
              }
            }
          }
        },
        responses: {
          '201': {
            description: 'Compra realizada com sucesso'
          },
          '400': {
            description: 'Dados inválidos ou estoque insuficiente'
          },
          '401': {
            description: 'Não autorizado'
          }
        }
      },
      get: {
        summary: 'Listar compras do usuário',
        tags: ['Compras'],
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Lista de compras do usuário'
          },
          '401': {
            description: 'Não autorizado'
          }
        }
      }
    },
    '/api/purchases/{id}': {
      get: {
        summary: 'Obter compra específica',
        tags: ['Compras'],
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string' }
          }
        ],
        responses: {
          '200': {
            description: 'Dados da compra'
          },
          '401': {
            description: 'Não autorizado'
          },
          '403': {
            description: 'Acesso negado'
          },
          '404': {
            description: 'Compra não encontrada'
          }
        }
      }
    }
  }
};

module.exports = swaggerSpec;
