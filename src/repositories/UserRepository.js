// Repository para usuários

const { getDatabase } = require('../database/memory');
const { Logger } = require('../config');

class UserRepository {
  findAll() {
    Logger.debug('UserRepository', 'Buscando todos os usuários');
    return getDatabase().getAllUsers();
  }

  findById(id) {
    Logger.debug('UserRepository', `Buscando usuário por ID: ${id}`);
    return getDatabase().getUserById(id);
  }

  findByEmail(email) {
    Logger.debug('UserRepository', `Buscando usuário por email: ${email}`);
    return getDatabase().getUserByEmail(email);
  }

  create(user) {
    Logger.log('UserRepository', `Criando novo usuário: ${user.email}`);
    return getDatabase().createUser(user);
  }
}

module.exports = UserRepository;
