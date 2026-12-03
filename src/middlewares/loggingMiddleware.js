// Middleware de logging

const { Logger } = require('../config');

const loggingMiddleware = (req, res, next) => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    Logger.log('HTTP', `${req.method} ${req.path} - Status: ${res.statusCode} - ${duration}ms`);
  });

  next();
};

module.exports = { loggingMiddleware };
