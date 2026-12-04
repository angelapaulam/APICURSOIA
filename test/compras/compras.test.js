const { expect } = require('chai');
const { fazerRequisicaoPost, fazerRequisicaoGet } = require('../helpers/requisicoes');
const { fazerLoginJoao, fazerLoginMaria, obterHeadersAutenticados } = require('../helpers/auth');
const dados = require('../fixtures/dados-teste.json');
require('dotenv').config();

describe('API de Compras - Testes Automatizados', () => {
  let tokenJoao, tokenMaria;
  let novaCompraId;

  /**
   * Hooks do Mocha - Executados antes/depois dos testes
   */
  before(async () => {
    // Fazer login dos usuários antes de executar os testes
    console.log('\n📌 Realizando login dos usuários...');
    tokenJoao = await fazerLoginJoao();
    tokenMaria = await fazerLoginMaria();
    console.log('✓ Tokens obtidos com sucesso\n');
  });

  /**
   * Suite de testes: POST /api/purchases
   */
  describe('POST /api/purchases - Criar Compra', () => {
    
    it('CT01: Deve criar uma compra com itens válidos (Status 201)', async () => {
      const payload = {
        items: [
          {
            productId: dados.produtos[0].id,
            quantity: 1,
            price: dados.produtos[0].preco
          },
          {
            productId: dados.produtos[1].id,
            quantity: 2,
            price: dados.produtos[1].preco
          }
        ]
      };

      const headers = obterHeadersAutenticados(tokenJoao);
      const resposta = await fazerRequisicaoPost('/api/purchases', payload, headers);

      // Validações
      expect(resposta.status).to.equal(201);
      expect(resposta.data).to.be.an('object');
      expect(resposta.data).to.have.all.keys('id', 'userId', 'items', 'totalPrice', 'status');
      expect(resposta.data.userId).to.equal(process.env.TEST_USER_1_ID);
      expect(resposta.data.items).to.have.lengthOf(2);
      expect(resposta.data.totalPrice).to.equal(2670);
      expect(resposta.data.status).to.equal('completed');

      // Capturar ID da compra para outros testes
      novaCompraId = resposta.data.id;
    });

    it('CT02: Deve retornar 400 ao tentar criar compra com estoque insuficiente', async () => {
      const payload = {
        items: [
          {
            productId: dados.produtos[0].id,
            quantity: 100, // Quantidade superior ao estoque
            price: dados.produtos[0].preco
          }
        ]
      };

      const headers = obterHeadersAutenticados(tokenJoao);
      const resposta = await fazerRequisicaoPost('/api/purchases', payload, headers);

      // Validações
      expect(resposta.status).to.equal(400);
      expect(resposta.data).to.have.property('error');
      expect(resposta.data.error).to.include('Estoque insuficiente');
    });

    it('CT03: Deve retornar 401 ao criar compra sem autenticação', async () => {
      const payload = {
        items: [
          {
            productId: dados.produtos[0].id,
            quantity: 1,
            price: dados.produtos[0].preco
          }
        ]
      };

      const resposta = await fazerRequisicaoPost('/api/purchases', payload);

      // Validações
      expect(resposta.status).to.equal(401);
      expect(resposta.data).to.have.property('error');
    });

    it('CT10: Deve criar compra com um único item (Status 201)', async () => {
      const payload = {
        items: [
          {
            productId: dados.produtos[2].id,
            quantity: 2,
            price: dados.produtos[2].preco
          }
        ]
      };

      const headers = obterHeadersAutenticados(tokenMaria);
      const resposta = await fazerRequisicaoPost('/api/purchases', payload, headers);

      // Validações
      expect(resposta.status).to.equal(201);
      expect(resposta.data).to.have.property('id');
      expect(resposta.data.items).to.have.lengthOf(1);
      expect(resposta.data.totalPrice).to.equal(700);
    });
  });

  /**
   * Suite de testes: GET /api/purchases
   */
  describe('GET /api/purchases - Listar Compras', () => {

    it('CT04: Deve listar compras do usuário autenticado (Status 200)', async () => {
      const headers = obterHeadersAutenticados(tokenJoao);
      const resposta = await fazerRequisicaoGet('/api/purchases', headers);

      // Validações
      expect(resposta.status).to.equal(200);
      expect(resposta.data).to.be.an('array');
      expect(resposta.data.length).to.be.greaterThan(0);

      // Validar estrutura de cada compra
      resposta.data.forEach(compra => {
        expect(compra).to.have.all.keys('id', 'userId', 'items', 'totalPrice', 'status', 'createdAt');
        expect(compra.userId).to.equal(process.env.TEST_USER_1_ID);
      });
    });

    it('CT05: Deve retornar 401 ao listar compras sem autenticação', async () => {
      const resposta = await fazerRequisicaoGet('/api/purchases');

      // Validações
      expect(resposta.status).to.equal(401);
      expect(resposta.data).to.have.property('error');
    });
  });

  /**
   * Suite de testes: GET /api/purchases/{id}
   */
  describe('GET /api/purchases/{id} - Obter Compra Específica', () => {

    it('CT06: Deve obter compra específica do usuário (Status 200)', async () => {
      const purchaseId = dados.compras[0].id;
      const headers = obterHeadersAutenticados(tokenJoao);
      const resposta = await fazerRequisicaoGet(`/api/purchases/${purchaseId}`, headers);

      // Validações
      expect(resposta.status).to.equal(200);
      expect(resposta.data).to.be.an('object');
      expect(resposta.data).to.have.all.keys('id', 'userId', 'items', 'totalPrice', 'status', 'createdAt');
      expect(resposta.data.id).to.equal(purchaseId);
      expect(resposta.data.userId).to.equal(process.env.TEST_USER_1_ID);
      expect(resposta.data.items).to.be.an('array');
      expect(resposta.data.totalPrice).to.be.a('number');
      expect(['pending', 'completed']).to.include(resposta.data.status);
    });

    it('CT07: Deve retornar 404 ao obter compra inexistente', async () => {
      const purchaseId = 'compra-inexistente-999999';
      const headers = obterHeadersAutenticados(tokenJoao);
      const resposta = await fazerRequisicaoGet(`/api/purchases/${purchaseId}`, headers);

      // Validações
      expect(resposta.status).to.equal(404);
      expect(resposta.data).to.have.property('error');
    });

    it('CT08: Deve retornar 403 ao acessar compra de outro usuário', async () => {
      // Compra de João
      const purchaseId = dados.compras[0].id;
      
      // Maria tenta acessar compra de João
      const headers = obterHeadersAutenticados(tokenMaria);
      const resposta = await fazerRequisicaoGet(`/api/purchases/${purchaseId}`, headers);

      // Validações
      expect(resposta.status).to.equal(403);
      expect(resposta.data).to.have.property('error');
      expect(resposta.data.error).to.include('permissão');
    });

    it('CT09: Deve retornar 401 ao obter compra sem autenticação', async () => {
      const purchaseId = dados.compras[0].id;
      const resposta = await fazerRequisicaoGet(`/api/purchases/${purchaseId}`);

      // Validações
      expect(resposta.status).to.equal(401);
      expect(resposta.data).to.have.property('error');
    });
  });

  /**
   * Suite de testes: Validações de Dados
   */
  describe('Validações de Dados e Schema', () => {

    it('Deve validar que resposta de criação de compra contém todos os campos obrigatórios', async () => {
      const payload = {
        items: [
          {
            productId: dados.produtos[1].id,
            quantity: 1,
            price: dados.produtos[1].preco
          }
        ]
      };

      const headers = obterHeadersAutenticados(tokenJoao);
      const resposta = await fazerRequisicaoPost('/api/purchases', payload, headers);

      const compra = resposta.data;

      // Validar tipos de dados
      expect(compra.id).to.be.a('string');
      expect(compra.userId).to.be.a('string');
      expect(compra.items).to.be.an('array');
      expect(compra.totalPrice).to.be.a('number');
      expect(compra.status).to.be.a('string');
      expect(['pending', 'completed']).to.include(compra.status);
    });

    it('Deve validar cálculo de totalPrice em novas compras', async () => {
      const payload = {
        items: [
          {
            productId: dados.produtos[0].id,
            quantity: 1,
            price: 2500.00
          },
          {
            productId: dados.produtos[1].id,
            quantity: 2,
            price: 85.00
          }
        ]
      };

      const headers = obterHeadersAutenticados(tokenMaria);
      const resposta = await fazerRequisicaoPost('/api/purchases', payload, headers);

      const compra = resposta.data;
      const totalEsperado = (1 * 2500) + (2 * 85); // 2670

      expect(compra.totalPrice).to.equal(totalEsperado);
    });

    it('Deve validar que items é um array não vazio', async () => {
      const purchaseId = dados.compras[0].id;
      const headers = obterHeadersAutenticados(tokenJoao);
      const resposta = await fazerRequisicaoGet(`/api/purchases/${purchaseId}`, headers);

      expect(resposta.data.items).to.be.an('array');
      expect(resposta.data.items.length).to.be.greaterThan(0);

      resposta.data.items.forEach(item => {
        expect(item).to.have.all.keys('productId', 'quantity', 'price');
        expect(item.productId).to.be.a('string');
        expect(item.quantity).to.be.a('number');
        expect(item.price).to.be.a('number');
      });
    });
  });

  /**
   * Suite de testes: Conformidade com JSON Schema
   */
  describe('Conformidade com JSON Schema do Swagger', () => {

    it('Deve retornar resposta conforme schema de criação (201)', async () => {
      const payload = {
        items: [
          {
            productId: dados.produtos[0].id,
            quantity: 1,
            price: dados.produtos[0].preco
          }
        ]
      };

      const headers = obterHeadersAutenticados(tokenJoao);
      const resposta = await fazerRequisicaoPost('/api/purchases', payload, headers);

      // Schema esperado para POST /api/purchases 201
      expect(resposta.status).to.equal(201);
      expect(resposta.data).to.be.an('object');
      expect(resposta.data).to.have.property('id').that.is.a('string');
      expect(resposta.data).to.have.property('userId').that.is.a('string');
      expect(resposta.data).to.have.property('items').that.is.an('array');
      expect(resposta.data).to.have.property('totalPrice').that.is.a('number');
      expect(resposta.data).to.have.property('status').that.is.a('string');
    });

    it('Deve retornar resposta conforme schema de erro (400)', async () => {
      const payload = {
        items: [
          {
            productId: 'produto-inexistente',
            quantity: 100,
            price: 999.99
          }
        ]
      };

      const headers = obterHeadersAutenticados(tokenJoao);
      const resposta = await fazerRequisicaoPost('/api/purchases', payload, headers);

      // Schema esperado para erros
      expect([400, 404]).to.include(resposta.status);
      expect(resposta.data).to.have.property('error').that.is.a('string');
    });

    it('Deve retornar resposta conforme schema de listagem (200)', async () => {
      const headers = obterHeadersAutenticados(tokenJoao);
      const resposta = await fazerRequisicaoGet('/api/purchases', headers);

      // Schema esperado para GET /api/purchases 200 (array direto)
      expect(resposta.status).to.equal(200);
      expect(resposta.data).to.be.an('array');
      expect(resposta.data.length).to.be.greaterThanOrEqual(0);

      resposta.data.forEach(purchase => {
        expect(purchase).to.have.all.keys('id', 'userId', 'items', 'totalPrice', 'status', 'createdAt');
      });
    });
  });
});

