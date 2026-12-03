// Middleware de autenticação

const AuthService = require('../services/AuthService');
const { Logger } = require('../config');

const authenticateToken = (req, res, next) => {
  Logger.debug('AuthMiddleware', 'Validando token JWT');

  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    Logger.error('AuthMiddleware', 'Token não fornecido');
    return res.status(401).json({ error: 'Token não fornecido' });
  }

  const verification = AuthService.verifyToken(token);

  if (!verification.valid) {
    Logger.error('AuthMiddleware', `Token inválido: ${verification.error}`);
    return res.status(403).json({ error: 'Token inválido ou expirado' });
  }

  req.user = verification.data;
  Logger.log('AuthMiddleware', `Usuário autenticado: ${verification.data.email}`);
  next();
};

module.exports = { authenticateToken };
