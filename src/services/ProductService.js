// Serviço de produto

const { Logger } = require('../config');
const ProductRepository = require('../repositories/ProductRepository');
const Product = require('../models/Product');

class ProductService {
  constructor() {
    this.productRepository = new ProductRepository();
  }

  getAllProducts() {
    Logger.log('ProductService', 'Buscando todos os produtos');
    const products = this.productRepository.findAll();
    return {
      success: true,
      products: products.map(p => ({
        id: p.id,
        name: p.name,
        description: p.description,
        price: p.price,
        stock: p.stock
      }))
    };
  }

  getProductById(id) {
    Logger.debug('ProductService', `Buscando produto: ${id}`);
    const product = this.productRepository.findById(id);
    if (!product) {
      Logger.error('ProductService', `Produto não encontrado: ${id}`);
      return { success: false, error: 'Produto não encontrado' };
    }

    return {
      success: true,
      product: {
        id: product.id,
        name: product.name,
        description: product.description,
        price: product.price,
        stock: product.stock
      }
    };
  }

  checkStock(productId, quantity) {
    Logger.debug('ProductService', `Verificando estoque do produto ${productId}: ${quantity} unidades`);
    const product = this.productRepository.findById(productId);
    if (!product) {
      return { available: false, reason: 'Produto não encontrado' };
    }

    if (product.stock < quantity) {
      return { available: false, reason: 'Estoque insuficiente' };
    }

    return { available: true };
  }

  updateStock(productId, newStock) {
    Logger.log('ProductService', `Atualizando estoque do produto ${productId}`);
    return this.productRepository.updateStock(productId, newStock);
  }
}

module.exports = ProductService;
