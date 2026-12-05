import http from 'k6/http';
import { fail, sleep } from 'k6';
import { Counter } from 'k6/metrics';
import { baseUrl, operations, request, requiredField } from './helpers.js';
import { createSummary } from './relatorio.js';

const usuariosIniciados = new Counter('usuarios_iniciados');
const thresholds = {
  http_req_failed: ['rate==0'],
  checks: ['rate==1'],
  usuarios_iniciados: ['count>=50'],
};
for (const operation of operations) {
  thresholds[`http_req_duration{operation:${operation.id}}`] = ['p(95)<200'];
  thresholds[`http_reqs{operation:${operation.id}}`] = ['count>=50'];
  thresholds[`http_req_failed{operation:${operation.id}}`] = ['rate==0'];
}

export const options = {
  stages: [
    { duration: '5s', target: 50 },
    { duration: '30s', target: 50 },
  ],
  thresholds,
  summaryTrendStats: ['avg', 'min', 'med', 'max', 'p(90)', 'p(95)'],
};

const op = Object.fromEntries(operations.map((operation) => [operation.id, operation]));
let user;
let purchaseId;
let started = false;
let registrationAttempted = false;
let purchaseAttempted = false;

export function setup() {
  const response = http.get(`${baseUrl}/api/products`, { tags: { name: 'Preparação: produtos' } });
  if (response.status !== 200) fail(`Preparação: não foi possível listar produtos (${response.status})`);
  const products = response.json();
  if (!Array.isArray(products) || products.length === 0) fail('Preparação: nenhum produto disponível');

  const requiredStock = products.map(() => 0);
  for (let i = 0; i < 50; i++) requiredStock[i % products.length]++;
  products.forEach((product, index) => {
    if (!product.id || !product.price || product.stock < requiredStock[index]) {
      fail(`Preparação: estoque ou dados insuficientes para o produto ${product.id}`);
    }
  });
  return { products, runId: `${Date.now()}-${Math.random().toString(36).slice(2)}` };
}

export default function (data) {
  if (!started) {
    usuariosIniciados.add(1);
    started = true;
  }
  const product = data.products[(__VU - 1) % data.products.length];

  request('GET', '/', op.raiz, 200);
  request('GET', '/health', op.health, 200);

  if (!user) {
    if (registrationAttempted) fail('O cadastro deste usuário já foi tentado sem sucesso');
    registrationAttempted = true;
    const email = `k6-${data.runId}-${__VU}@example.com`;
    const password = 'teste-k6-123';
    const response = request('POST', '/api/users/register', op.cadastro, 201, {
      name: `Usuário K6 ${__VU}`, email, password,
    });
    user = { id: requiredField(response, 'id', op.cadastro), email, password };
  }

  const login = request('POST', '/api/users/login', op.login, 200, {
    email: user.email, password: user.password,
  });
  const token = requiredField(login, 'token', op.login);

  request('GET', '/api/users', op.listar_usuarios, 200, undefined, token);
  request('GET', `/api/users/${user.id}`, op.obter_usuario, 200, undefined, token);
  request('GET', '/api/products', op.listar_produtos, 200);
  request('GET', `/api/products/${product.id}`, op.obter_produto, 200);

  if (!purchaseId) {
    if (purchaseAttempted) fail('A compra deste usuário já foi tentada sem sucesso');
    purchaseAttempted = true;
    const response = request('POST', '/api/purchases', op.criar_compra, 201, {
      items: [{ productId: product.id, quantity: 1, price: product.price }],
    }, token);
    purchaseId = requiredField(response, 'id', op.criar_compra);
  }

  request('GET', '/api/purchases', op.listar_compras, 200, undefined, token);
  request('GET', `/api/purchases/${purchaseId}`, op.obter_compra, 200, undefined, token);
  request('GET', '/api/purchases/admin/all', op.listar_todas_compras, 200, undefined, token);
  sleep(1);
}

export function handleSummary(data) {
  return createSummary(data);
}
