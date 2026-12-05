import http from 'k6/http';
import { check, fail } from 'k6';

export const baseUrl = (__ENV.K6_BASE_URL || 'http://127.0.0.1:3000').replace(/\/+$/, '');

export const operations = [
  { id: 'raiz', label: 'GET /' },
  { id: 'health', label: 'GET /health' },
  { id: 'cadastro', label: 'POST /api/users/register' },
  { id: 'login', label: 'POST /api/users/login' },
  { id: 'listar_usuarios', label: 'GET /api/users' },
  { id: 'obter_usuario', label: 'GET /api/users/{id}' },
  { id: 'listar_produtos', label: 'GET /api/products' },
  { id: 'obter_produto', label: 'GET /api/products/{id}' },
  { id: 'criar_compra', label: 'POST /api/purchases' },
  { id: 'listar_compras', label: 'GET /api/purchases' },
  { id: 'obter_compra', label: 'GET /api/purchases/{id}' },
  { id: 'listar_todas_compras', label: 'GET /api/purchases/admin/all' },
];

export function request(method, path, operation, status, body, token) {
  const headers = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = http.request(method, `${baseUrl}${path}`, body === undefined ? null : JSON.stringify(body), {
    headers,
    tags: { operation: operation.id, name: operation.label },
  });
  if (!check(response, { [`${operation.label}: status ${status}`]: (r) => r.status === status })) {
    fail(`${operation.label}: esperado ${status}, recebido ${response.status}`);
  }
  return response;
}

export function requiredField(response, field, operation) {
  let value;
  try {
    value = response.json(field);
  } catch (error) {
    fail(`${operation.label}: resposta JSON inválida: ${error.message}`);
  }
  if (!value) fail(`${operation.label}: campo ${field} ausente na resposta`);
  return value;
}
