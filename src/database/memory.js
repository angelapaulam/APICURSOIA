// Banco de dados em memória

const { v4: uuidv4 } = require('uuid');
const { Logger } = require('../config');

class Database {
  constructor() {
    this.users = [];
    this.products = [];
    this.purchases = [];
    this.initializeTestData();
  }

  initializeTestData() {
    Logger.log('DATABASE', 'Inicializando dados de teste');

    // Usuários de teste
    this.users = [
      {
        id: 'user-001',
        name: 'João Silva',
        email: 'joao@example.com',
        password: 'senha123',
        createdAt: new Date()
      },
      {
        id: 'user-002',
        name: 'Maria Santos',
        email: 'maria@example.com',
        password: 'senha456',
        createdAt: new Date()
      },
      {
        id: 'user-003',
        name: 'Pedro Oliveira',
        email: 'pedro@example.com',
        password: 'senha789',
        createdAt: new Date()
      }
    ];

    // Produtos de teste
    this.products = [
      {
        id: 'prod-001',
        name: 'Notebook Dell',
        description: 'Notebook com processador Intel i7',
        price: 2500.00,
        stock: 15,
        createdAt: new Date()
      },
      {
        id: 'prod-002',
        name: 'Mouse Logitech',
        description: 'Mouse sem fio com precisão alta',
        price: 85.00,
        stock: 50,
        createdAt: new Date()
      },
      {
        id: 'prod-003',
        name: 'Teclado Mecânico',
        description: 'Teclado mecânico RGB',
        price: 350.00,
        stock: 25,
        createdAt: new Date()
      },
      {
        id: 'prod-004',
        name: 'Monitor 27 polegadas',
        description: 'Monitor Full HD com 144Hz',
        price: 1200.00,
        stock: 10,
        createdAt: new Date()
      },
      {
        id: 'prod-005',
        name: 'Webcam Full HD',
        description: 'Webcam com autofoco',
        price: 220.00,
        stock: 30,
        createdAt: new Date()
      },
      {
        id: 'prod-006',
        name: 'Headset Gamer',
        description: 'Headset com som 7.1 surround',
        price: 320.00,
        stock: 20,
        createdAt: new Date()
      }
    ];

    // Compras de teste
    this.purchases = [
      {
        id: 'purchase-001',
        userId: 'user-001',
        items: [
          { productId: 'prod-001', quantity: 1, price: 2500.00 },
          { productId: 'prod-002', quantity: 2, price: 85.00 }
        ],
        totalPrice: 2670.00,
        status: 'completed',
        createdAt: new Date('2024-11-25')
      },
      {
        id: 'purchase-002',
        userId: 'user-002',
        items: [
          { productId: 'prod-003', quantity: 1, price: 350.00 },
          { productId: 'prod-005', quantity: 1, price: 220.00 }
        ],
        totalPrice: 570.00,
        status: 'completed',
        createdAt: new Date('2024-11-26')
      },
      {
        id: 'purchase-003',
        userId: 'user-003',
        items: [
          { productId: 'prod-004', quantity: 1, price: 1200.00 },
          { productId: 'prod-006', quantity: 1, price: 320.00 }
        ],
        totalPrice: 1520.00,
        status: 'pending',
        createdAt: new Date('2024-11-27')
      }
    ];

    Logger.log('DATABASE', `${this.users.length} usuários carregados`);
    Logger.log('DATABASE', `${this.products.length} produtos carregados`);
    Logger.log('DATABASE', `${this.purchases.length} compras carregadas`);
  }

  // Métodos para usuários
  getAllUsers() {
    return this.users;
  }

  getUserById(id) {
    return this.users.find(u => u.id === id);
  }

  getUserByEmail(email) {
    return this.users.find(u => u.email === email);
  }

  createUser(user) {
    const newUser = {
      id: uuidv4(),
      ...user,
      createdAt: new Date()
    };
    this.users.push(newUser);
    return newUser;
  }

  // Métodos para produtos
  getAllProducts() {
    return this.products;
  }

  getProductById(id) {
    return this.products.find(p => p.id === id);
  }

  updateProductStock(productId, newStock) {
    const product = this.getProductById(productId);
    if (product) {
      product.stock = newStock;
      return product;
    }
    return null;
  }

  // Métodos para compras
  getAllPurchases() {
    return this.purchases;
  }

  getPurchasesByUserId(userId) {
    return this.purchases.filter(p => p.userId === userId);
  }

  getPurchaseById(id) {
    return this.purchases.find(p => p.id === id);
  }

  createPurchase(purchase) {
    const newPurchase = {
      id: uuidv4(),
      ...purchase,
      status: 'pending',
      createdAt: new Date()
    };
    this.purchases.push(newPurchase);
    return newPurchase;
  }

  updatePurchaseStatus(purchaseId, status) {
    const purchase = this.getPurchaseById(purchaseId);
    if (purchase) {
      purchase.status = status;
      return purchase;
    }
    return null;
  }
}

// Singleton
let database = null;

function getDatabase() {
  if (!database) {
    database = new Database();
  }
  return database;
}

module.exports = { getDatabase };
