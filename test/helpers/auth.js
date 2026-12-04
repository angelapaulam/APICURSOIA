const axios = require('axios');
require('dotenv').config();

const API_BASE_URL = process.env.API_BASE_URL;

/**
 * Helper para realizar login e obter token JWT
 * @param {string} email - Email do usuário
 * @param {string} password - Senha do usuário
 * @returns {Promise<{token: string, user: object}>} Token e dados do usuário
 */
async function fazerLogin(email, password) {
  try {
    const response = await axios.post(`${API_BASE_URL}/api/users/login`, {
      email,
      password
    }, {
      timeout: parseInt(process.env.REQUEST_TIMEOUT || 5000)
    });
    
    return {
      token: response.data.token,
      user: response.data.user,
      statusCode: response.status
    };
  } catch (erro) {
    throw new Error(`Erro ao fazer login: ${erro.message}`);
  }
}

/**
 * Helper para obter headers com autenticação
 * @param {string} token - Token JWT
 * @returns {object} Headers para requisição autenticada
 */
function obterHeadersAutenticados(token) {
  return {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  };
}

/**
 * Helper para fazer login do usuário 1 (João)
 * @returns {Promise<string>} Token de acesso
 */
async function fazerLoginJoao() {
  const resultado = await fazerLogin(
    process.env.TEST_USER_1_EMAIL,
    process.env.TEST_USER_1_PASSWORD
  );
  return resultado.token;
}

/**
 * Helper para fazer login do usuário 2 (Maria)
 * @returns {Promise<string>} Token de acesso
 */
async function fazerLoginMaria() {
  const resultado = await fazerLogin(
    process.env.TEST_USER_2_EMAIL,
    process.env.TEST_USER_2_PASSWORD
  );
  return resultado.token;
}

/**
 * Helper para fazer login do usuário 3 (Pedro)
 * @returns {Promise<string>} Token de acesso
 */
async function fazerLoginPedro() {
  const resultado = await fazerLogin(
    process.env.TEST_USER_3_EMAIL,
    process.env.TEST_USER_3_PASSWORD
  );
  return resultado.token;
}

module.exports = {
  fazerLogin,
  obterHeadersAutenticados,
  fazerLoginJoao,
  fazerLoginMaria,
  fazerLoginPedro
};
