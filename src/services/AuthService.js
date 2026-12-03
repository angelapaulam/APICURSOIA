// Serviço de autenticação

const jwt = require('jsonwebtoken');
const { ENV, Logger } = require('../config');

class AuthService {
  static generateToken(user) {
    Logger.log('AuthService', `Gerando token para usuário: ${user.email}`);
    
    const payload = {
      id: user.id,
      email: user.email,
      name: user.name
    };

    const token = jwt.sign(payload, ENV.JWT_SECRET, { expiresIn: '24h' });
    return token;
  }

  static verifyToken(token) {
    try {
      Logger.debug('AuthService', 'Verificando token JWT');
      const decoded = jwt.verify(token, ENV.JWT_SECRET);
      return { valid: true, data: decoded };
    } catch (error) {
      Logger.error('AuthService', 'Token inválido ou expirado', error.message);
      return { valid: false, error: error.message };
    }
  }

  static validatePassword(password, storedPassword) {
    // Em produção, usar bcrypt para hash. Para simplicidade, comparar diretamente
    Logger.debug('AuthService', 'Validando senha');
    return password === storedPassword;
  }
}

module.exports = AuthService;
