// Controller de compras

const { Logger } = require('../config');
const PurchaseService = require('../services/PurchaseService');
const { authenticateToken } = require('../middlewares/authMiddleware');
const express = require('express');

const router = express.Router();
const purchaseService = new PurchaseService();

// POST /api/purchases - Criar nova compra (protegido)
router.post('/', authenticateToken, (req, res) => {
  Logger.log('PurchaseController', 'POST /api/purchases');

  const { items } = req.body;
  const userId = req.user.id;

  if (!items || !Array.isArray(items) || items.length === 0) {
    Logger.error('PurchaseController', 'Items inválido');
    return res.status(400).json({ error: 'Items é obrigatório e deve ser um array não vazio' });
  }

  for (let item of items) {
    if (!item.productId || !item.quantity || item.quantity <= 0 || !item.price || item.price <= 0) {
      Logger.error('PurchaseController', 'Item com dados inválidos');
      return res.status(400).json({ error: 'Cada item deve conter productId, quantity e price válidos' });
    }
  }

  const result = purchaseService.createPurchase(userId, items);

  if (!result.success) {
    return res.status(400).json({ error: result.error });
  }

  res.status(201).json({
    message: 'Compra realizada com sucesso',
    purchase: result.purchase
  });
});

// GET /api/purchases - Listar compras do usuário (protegido)
router.get('/', authenticateToken, (req, res) => {
  Logger.log('PurchaseController', 'GET /api/purchases');

  const userId = req.user.id;
  const result = purchaseService.getPurchasesByUserId(userId);

  res.json({
    message: 'Compras do usuário listadas com sucesso',
    total: result.purchases.length,
    purchases: result.purchases
  });
});

// GET /api/purchases/:id - Obter compra específica (protegido)
router.get('/:id', authenticateToken, (req, res) => {
  Logger.log('PurchaseController', `GET /api/purchases/${req.params.id}`);

  const result = purchaseService.getPurchaseById(req.params.id);

  if (!result.success) {
    return res.status(404).json({ error: result.error });
  }

  // Verificar se o usuário é o dono da compra
  if (result.purchase.userId !== req.user.id) {
    Logger.error('PurchaseController', `Usuário não autorizado: ${req.user.id}`);
    return res.status(403).json({ error: 'Você não tem permissão para acessar esta compra' });
  }

  res.json({
    message: 'Compra obtida com sucesso',
    purchase: result.purchase
  });
});

// GET /api/purchases/admin/all - Listar todas as compras (protegido)
// Nota: Em uma aplicação real, isso teria controle de permissões de admin
router.get('/admin/all', authenticateToken, (req, res) => {
  Logger.log('PurchaseController', 'GET /api/purchases/admin/all');

  const result = purchaseService.getAllPurchases();

  res.json({
    message: 'Todas as compras listadas com sucesso',
    total: result.purchases.length,
    purchases: result.purchases
  });
});

module.exports = router;
