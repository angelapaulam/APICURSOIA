// Serviço de usuário

const { Logger } = require('../config');
const UserRepository = require('../repositories/UserRepository');
const User = require('../models/User');
const AuthService = require('./AuthService');

class UserService {
  constructor() {
    this.userRepository = new UserRepository();
  }

  register(name, email, password) {
    Logger.log('UserService', `Iniciando registro de novo usuário: ${email}`);

    // Validar dados
    const validation = User.validate({ name, email, password });
    if (!validation.valid) {
      Logger.error('UserService', `Falha na validação: ${validation.error}`);
      return { success: false, error: validation.error };
    }

    // Verificar se email já existe
    const existingUser = this.userRepository.findByEmail(email);
    if (existingUser) {
      Logger.error('UserService', `Email já cadastrado: ${email}`);
      return { success: false, error: 'Email já cadastrado' };
    }

    // Criar novo usuário
    const newUser = new User(name, email, password);
    const createdUser = this.userRepository.create(newUser);

    Logger.log('UserService', `Usuário registrado com sucesso: ${email}`);
    return {
      success: true,
      user: {
        id: createdUser.id,
        name: createdUser.name,
        email: createdUser.email
      }
    };
  }

  login(email, password) {
    Logger.log('UserService', `Tentativa de login: ${email}`);

    // Buscar usuário
    const user = this.userRepository.findByEmail(email);
    if (!user) {
      Logger.error('UserService', `Usuário não encontrado: ${email}`);
      return { success: false, error: 'Email ou senha incorretos' };
    }

    // Validar senha
    if (!AuthService.validatePassword(password, user.password)) {
      Logger.error('UserService', `Senha incorreta para usuário: ${email}`);
      return { success: false, error: 'Email ou senha incorretos' };
    }

    // Gerar token
    const token = AuthService.generateToken(user);

    Logger.log('UserService', `Login bem-sucedido: ${email}`);
    return {
      success: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    };
  }

  getUserById(id) {
    Logger.debug('UserService', `Buscando usuário: ${id}`);
    return this.userRepository.findById(id);
  }

  getAllUsers() {
    Logger.debug('UserService', 'Buscando todos os usuários');
    return this.userRepository.findAll();
  }
}

module.exports = UserService;
