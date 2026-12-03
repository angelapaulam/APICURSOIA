// Controller de autenticação e usuários

const { Logger } = require('../config');
const UserService = require('../services/UserService');
const express = require('express');
const { authenticateToken } = require('../middlewares/authMiddleware');

const router = express.Router();
const userService = new UserService();

// POST /api/users/register - Cadastro de usuário
router.post('/register', (req, res) => {
  Logger.log('UserController', 'POST /api/users/register');

  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    Logger.error('UserController', 'Dados obrigatórios faltando');
    return res.status(400).json({ error: 'Nome, email e senha são obrigatórios' });
  }

  const result = userService.register(name, email, password);

  if (!result.success) {
    return res.status(400).json({ error: result.error });
  }

  res.status(201).json({
    message: 'Usuário registrado com sucesso',
    user: result.user
  });
});

// POST /api/users/login - Login de usuário
router.post('/login', (req, res) => {
  Logger.log('UserController', 'POST /api/users/login');

  const { email, password } = req.body;

  if (!email || !password) {
    Logger.error('UserController', 'Email ou senha faltando');
    return res.status(400).json({ error: 'Email e senha são obrigatórios' });
  }

  const result = userService.login(email, password);

  if (!result.success) {
    return res.status(401).json({ error: result.error });
  }

  res.json({
    message: 'Login bem-sucedido',
    token: result.token,
    user: result.user
  });
});

// GET /api/users - Listar todos os usuários (protegido)
router.get('/', authenticateToken, (req, res) => {
  Logger.log('UserController', 'GET /api/users');

  const users = userService.getAllUsers();
  res.json({
    message: 'Usuários listados com sucesso',
    total: users.length,
    users: users.map(u => ({
      id: u.id,
      name: u.name,
      email: u.email,
      createdAt: u.createdAt
    }))
  });
});

// GET /api/users/:id - Obter usuário específico (protegido)
router.get('/:id', authenticateToken, (req, res) => {
  Logger.log('UserController', `GET /api/users/${req.params.id}`);

  const user = userService.getUserById(req.params.id);

  if (!user) {
    Logger.error('UserController', `Usuário não encontrado: ${req.params.id}`);
    return res.status(404).json({ error: 'Usuário não encontrado' });
  }

  res.json({
    message: 'Usuário obtido com sucesso',
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt
    }
  });
});

module.exports = router;
