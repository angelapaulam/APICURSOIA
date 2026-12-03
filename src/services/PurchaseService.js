// Serviço de compra

const { Logger } = require('../config');
const PurchaseRepository = require('../repositories/PurchaseRepository');
const ProductRepository = require('../repositories/ProductRepository');
const Purchase = require('../models/Purchase');

class PurchaseService {
  constructor() {
    this.purchaseRepository = new PurchaseRepository();
    this.productRepository = new ProductRepository();
  }

  createPurchase(userId, items) {
    Logger.log('PurchaseService', `Iniciando processo de compra para usuário: ${userId}`);

    // Validar dados
    const purchaseData = { userId, items };
    const validation = Purchase.validate(purchaseData);
    if (!validation.valid) {
      Logger.error('PurchaseService', `Falha na validação: ${validation.error}`);
      return { success: false, error: validation.error };
    }

    // Validar disponibilidade de produtos
    for (let item of items) {
      const product = this.productRepository.findById(item.productId);
      if (!product) {
        Logger.error('PurchaseService', `Produto não encontrado: ${item.productId}`);
        return { success: false, error: `Produto ${item.productId} não encontrado` };
      }

      if (product.stock < item.quantity) {
        Logger.error('PurchaseService', `Estoque insuficiente para produto: ${item.productId}`);
        return { success: false, error: `Estoque insuficiente para ${product.name}` };
      }
    }

    // Criar compra
    const purchase = new Purchase(userId, items);
    const createdPurchase = this.purchaseRepository.create(purchase);

    // Atualizar estoque dos produtos
    for (let item of items) {
      const product = this.productRepository.findById(item.productId);
      this.productRepository.updateStock(item.productId, product.stock - item.quantity);
    }

    // Marcar compra como concluída
    this.purchaseRepository.updateStatus(createdPurchase.id, 'completed');

    Logger.log('PurchaseService', `Compra criada com sucesso: ${createdPurchase.id}`);
    return {
      success: true,
      purchase: {
        id: createdPurchase.id,
        userId: createdPurchase.userId,
        items: createdPurchase.items,
        totalPrice: createdPurchase.totalPrice,
        status: 'completed'
      }
    };
  }

  getPurchasesByUserId(userId) {
    Logger.debug('PurchaseService', `Buscando compras do usuário: ${userId}`);
    const purchases = this.purchaseRepository.findByUserId(userId);
    return {
      success: true,
      purchases: purchases.map(p => ({
        id: p.id,
        userId: p.userId,
        items: p.items,
        totalPrice: p.totalPrice,
        status: p.status,
        createdAt: p.createdAt
      }))
    };
  }

  getPurchaseById(id) {
    Logger.debug('PurchaseService', `Buscando compra: ${id}`);
    const purchase = this.purchaseRepository.findById(id);
    if (!purchase) {
      Logger.error('PurchaseService', `Compra não encontrada: ${id}`);
      return { success: false, error: 'Compra não encontrada' };
    }

    return {
      success: true,
      purchase: {
        id: purchase.id,
        userId: purchase.userId,
        items: purchase.items,
        totalPrice: purchase.totalPrice,
        status: purchase.status,
        createdAt: purchase.createdAt
      }
    };
  }

  getAllPurchases() {
    Logger.log('PurchaseService', 'Buscando todas as compras');
    const purchases = this.purchaseRepository.findAll();
    return {
      success: true,
      purchases: purchases.map(p => ({
        id: p.id,
        userId: p.userId,
        items: p.items,
        totalPrice: p.totalPrice,
        status: p.status,
        createdAt: p.createdAt
      }))
    };
  }
}

module.exports = PurchaseService;
