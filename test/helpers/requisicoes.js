const axios = require('axios');
require('dotenv').config();

const API_BASE_URL = process.env.API_BASE_URL;

/**
 * Helper para fazer requisições GET
 * @param {string} endpoint - Endpoint da API
 * @param {object} headers - Headers customizados (opcional)
 * @returns {Promise<object>} Resposta da API
 */
async function fazerRequisicaoGet(endpoint, headers = {}) {
  try {
    const config = {
      method: 'GET',
      url: `${API_BASE_URL}${endpoint}`,
      headers: {
        'Content-Type': 'application/json',
        ...headers
      },
      timeout: parseInt(process.env.REQUEST_TIMEOUT || 5000),
      validateStatus: () => true // Não lança erro em qualquer status
    };

    return await axios(config);
  } catch (erro) {
    throw new Error(`Erro ao fazer GET ${endpoint}: ${erro.message}`);
  }
}

/**
 * Helper para fazer requisições POST
 * @param {string} endpoint - Endpoint da API
 * @param {object} dados - Dados a enviar no corpo
 * @param {object} headers - Headers customizados (opcional)
 * @returns {Promise<object>} Resposta da API
 */
async function fazerRequisicaoPost(endpoint, dados = {}, headers = {}) {
  try {
    const config = {
      method: 'POST',
      url: `${API_BASE_URL}${endpoint}`,
      data: dados,
      headers: {
        'Content-Type': 'application/json',
        ...headers
      },
      timeout: parseInt(process.env.REQUEST_TIMEOUT || 5000),
      validateStatus: () => true
    };

    return await axios(config);
  } catch (erro) {
    throw new Error(`Erro ao fazer POST ${endpoint}: ${erro.message}`);
  }
}

/**
 * Helper para fazer requisições PUT
 * @param {string} endpoint - Endpoint da API
 * @param {object} dados - Dados a enviar no corpo
 * @param {object} headers - Headers customizados (opcional)
 * @returns {Promise<object>} Resposta da API
 */
async function fazerRequisicaoPut(endpoint, dados = {}, headers = {}) {
  try {
    const config = {
      method: 'PUT',
      url: `${API_BASE_URL}${endpoint}`,
      data: dados,
      headers: {
        'Content-Type': 'application/json',
        ...headers
      },
      timeout: parseInt(process.env.REQUEST_TIMEOUT || 5000),
      validateStatus: () => true
    };

    return await axios(config);
  } catch (erro) {
    throw new Error(`Erro ao fazer PUT ${endpoint}: ${erro.message}`);
  }
}

/**
 * Helper para fazer requisições DELETE
 * @param {string} endpoint - Endpoint da API
 * @param {object} headers - Headers customizados (opcional)
 * @returns {Promise<object>} Resposta da API
 */
async function fazerRequisicaoDelete(endpoint, headers = {}) {
  try {
    const config = {
      method: 'DELETE',
      url: `${API_BASE_URL}${endpoint}`,
      headers: {
        'Content-Type': 'application/json',
        ...headers
      },
      timeout: parseInt(process.env.REQUEST_TIMEOUT || 5000),
      validateStatus: () => true
    };

    return await axios(config);
  } catch (erro) {
    throw new Error(`Erro ao fazer DELETE ${endpoint}: ${erro.message}`);
  }
}

module.exports = {
  fazerRequisicaoGet,
  fazerRequisicaoPost,
  fazerRequisicaoPut,
  fazerRequisicaoDelete
};
