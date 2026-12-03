// Repository para compras

const { getDatabase } = require('../database/memory');
const { Logger } = require('../config');

class PurchaseRepository {
  findAll() {
    Logger.debug('PurchaseRepository', 'Buscando todas as compras');
    return getDatabase().getAllPurchases();
  }

  findById(id) {
    Logger.debug('PurchaseRepository', `Buscando compra por ID: ${id}`);
    return getDatabase().getPurchaseById(id);
  }

  findByUserId(userId) {
    Logger.debug('PurchaseRepository', `Buscando compras do usuário: ${userId}`);
    return getDatabase().getPurchasesByUserId(userId);
  }

  create(purchase) {
    Logger.log('PurchaseRepository', `Criando nova compra para usuário: ${purchase.userId}`);
    return getDatabase().createPurchase(purchase);
  }

  updateStatus(purchaseId, status) {
    Logger.log('PurchaseRepository', `Atualizando status da compra ${purchaseId} para ${status}`);
    return getDatabase().updatePurchaseStatus(purchaseId, status);
  }
}

module.exports = PurchaseRepository;
