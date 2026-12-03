// Configurações globais e utilitários de log

const ENV = {
  PORT: process.env.PORT || 3000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  JWT_SECRET: process.env.JWT_SECRET || 'sua_chave_secreta_super_segura_123'
};

class Logger {
  static log(layer, message, data = '') {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] [${layer}] ${message}`;
    if (data) {
      console.log(logMessage, data);
    } else {
      console.log(logMessage);
    }
  }

  static error(layer, message, error = '') {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] [${layer}] ERROR: ${message}`;
    if (error) {
      console.error(logMessage, error);
    } else {
      console.error(logMessage);
    }
  }

  static debug(layer, message, data = '') {
    if (ENV.NODE_ENV === 'development') {
      const timestamp = new Date().toISOString();
      const logMessage = `[${timestamp}] [${layer}] DEBUG: ${message}`;
      if (data) {
        console.log(logMessage, data);
      } else {
        console.log(logMessage);
      }
    }
  }
}

module.exports = { ENV, Logger };
