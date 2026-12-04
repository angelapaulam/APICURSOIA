// Controller de produtos

const { Logger } = require('../config');
const ProductService = require('../services/ProductService');
const { authenticateToken } = require('../middlewares/authMiddleware');
const express = require('express');

const router = express.Router();
const productService = new ProductService();

// GET /api/products - Listar todos os produtos
router.get('/', (req, res) => {
  Logger.log('ProductController', 'GET /api/products');

  const result = productService.getAllProducts();

  res.set('X-Total-Count', result.products.length);
  res.json(result.products);
});

// GET /api/products/:id - Obter produto específico
router.get('/:id', (req, res) => {
  Logger.log('ProductController', `GET /api/products/${req.params.id}`);

  const result = productService.getProductById(req.params.id);

  if (!result.success) {
    return res.status(404).json({ error: result.error });
  }

  res.json(result.product);
});

module.exports = router;
