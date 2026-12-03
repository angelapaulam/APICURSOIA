// Servidor principal da aplicação

const express = require('express');
const swaggerUi = require('swagger-ui-express');
const { ENV, Logger } = require('./config');
const { loggingMiddleware } = require('./middlewares/loggingMiddleware');
const swaggerSpec = require('./swagger');

// Importar controllers
const userController = require('./controllers/userController');
const productController = require('./controllers/productController');
const purchaseController = require('./controllers/purchaseController');

// Criar aplicação Express
const app = express();

// Middlewares globais
app.use(express.json());
app.use(loggingMiddleware);

// Rota de saúde
app.get('/health', (req, res) => {
  Logger.log('Server', 'GET /health');
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Swagger
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Rotas da API
app.use('/api/users', userController);
app.use('/api/products', productController);
app.use('/api/purchases', purchaseController);

// Rota raiz
app.get('/', (req, res) => {
  Logger.log('Server', 'GET /');
  res.json({
    message: 'Bem-vindo à API de Compras',
    version: '1.0.0',
    documentation: 'http://localhost:3000/api/docs',
    health: 'http://localhost:3000/health'
  });
});

// Manipulador de rotas não encontradas
app.use((req, res) => {
  Logger.error('Server', `Rota não encontrada: ${req.method} ${req.path}`);
  res.status(404).json({
    error: 'Rota não encontrada',
    path: req.path,
    method: req.method
  });
});

// Manipulador de erros global
app.use((err, req, res, next) => {
  Logger.error('Server', 'Erro não tratado', err.message);
  res.status(500).json({
    error: 'Erro interno do servidor',
    message: ENV.NODE_ENV === 'development' ? err.message : 'Algo deu errado'
  });
});

// Iniciar servidor
const PORT = ENV.PORT;
const server = app.listen(PORT, () => {
  Logger.log('Server', `Servidor iniciado na porta ${PORT}`);
  Logger.log('Server', `Ambiente: ${ENV.NODE_ENV}`);
  Logger.log('Server', `Documentação disponível em: http://localhost:${PORT}/api/docs`);
  Logger.log('Server', `Health check em: http://localhost:${PORT}/health`);
});

// Tratamento de sinais de encerramento
process.on('SIGTERM', () => {
  Logger.log('Server', 'SIGTERM recebido. Encerrando servidor...');
  server.close(() => {
    Logger.log('Server', 'Servidor encerrado');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  Logger.log('Server', 'SIGINT recebido. Encerrando servidor...');
  server.close(() => {
    Logger.log('Server', 'Servidor encerrado');
    process.exit(0);
  });
});

module.exports = app;
