// Model para usuário

class User {
  constructor(name, email, password) {
    this.name = name;
    this.email = email;
    this.password = password;
  }

  static validate(user) {
    if (!user.name || typeof user.name !== 'string' || user.name.trim() === '') {
      return { valid: false, error: 'Nome é obrigatório' };
    }

    if (!user.email || typeof user.email !== 'string' || !this.isValidEmail(user.email)) {
      return { valid: false, error: 'Email inválido' };
    }

    if (!user.password || typeof user.password !== 'string' || user.password.length < 6) {
      return { valid: false, error: 'Senha deve ter no mínimo 6 caracteres' };
    }

    return { valid: true };
  }

  static isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}

module.exports = User;
