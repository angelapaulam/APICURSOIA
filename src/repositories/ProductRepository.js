// Repository para produtos

const { getDatabase } = require('../database/memory');
const { Logger } = require('../config');

class ProductRepository {
  findAll() {
    Logger.debug('ProductRepository', 'Buscando todos os produtos');
    return getDatabase().getAllProducts();
  }

  findById(id) {
    Logger.debug('ProductRepository', `Buscando produto por ID: ${id}`);
    return getDatabase().getProductById(id);
  }

  updateStock(productId, newStock) {
    Logger.log('ProductRepository', `Atualizando estoque do produto ${productId} para ${newStock}`);
    return getDatabase().updateProductStock(productId, newStock);
  }
}

module.exports = ProductRepository;
