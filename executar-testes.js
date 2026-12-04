#!/usr/bin/env node

const fs = require('fs');
const https = require('https');
const http = require('http');
const path = require('path');

// Cores ANSI para terminal
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
};

class ExecutorTestes {
  constructor(casosPath, saidaPath) {
    this.casosPath = casosPath;
    this.saidaPath = saidaPath;
    this.casos = null;
    this.variaveisCapturadas = {};
    this.resultados = [];
  }

  async executar() {
    console.log(`${colors.cyan}[EXECUTOR] Carregando casos de teste...${colors.reset}`);
    this.carregarCasos();
    
    console.log(`${colors.cyan}[EXECUTOR] Executando ${this.casos.casos.length} casos...${colors.reset}\n`);
    
    for (const caso of this.casos.casos) {
      await this.executarCaso(caso);
    }
    
    console.log(`${colors.cyan}[EXECUTOR] Salvando resultados em ${this.saidaPath}...${colors.reset}`);
    this.salvarResultados();
    console.log(`${colors.green}✓ Testes concluídos!${colors.reset}`);
  }

  carregarCasos() {
    const conteudo = fs.readFileSync(this.casosPath, 'utf-8');
    this.casos = JSON.parse(conteudo);
  }

  async executarCaso(caso) {
    console.log(`${colors.blue}→ ${caso.id}: ${caso.titulo}${colors.reset}`);
    
    const resultado = {
      id: caso.id,
      operacao: caso.operacao,
      titulo: caso.titulo,
      status_esperado: caso.status_esperado || null,
      preparacao: caso.preparacao || false,
      executar: caso.executar !== false,
      requisicao: null,
      resposta: null,
      status_recebido: null,
      resultado: 'não executado',
      erros: [],
      avisos: []
    };

    if (!resultado.executar) {
      resultado.resultado = 'não executado';
      resultado.motivo = caso.motivo || 'Marcado como não executável';
      this.resultados.push(resultado);
      console.log(`  ${colors.yellow}⊘ Não executado${colors.reset}\n`);
      return;
    }

    try {
      // Preparar requisição
      const requisicaoPronta = this.prepararRequisicao(caso.requisicao);
      resultado.requisicao = requisicaoPronta;

      // Executar requisição
      const resposta = await this.enviarRequisicao(requisicaoPronta);
      resultado.status_recebido = resposta.statusCode;
      resultado.resposta = resposta.corpo;

      // Capturar variáveis se necessário
      if (caso.capturar) {
        this.capturarVariaveis(caso.capturar, resposta.corpo);
      }

      // Validar resultado
      if (caso.preparacao) {
        resultado.resultado = 'preparação concluída';
        console.log(`  ${colors.green}✓ Preparação OK${colors.reset}\n`);
      } else {
        if (resposta.statusCode.toString() === caso.status_esperado) {
          resultado.resultado = 'conforme';
          console.log(`  ${colors.green}✓ Status ${resposta.statusCode} conforme esperado${colors.reset}\n`);
        } else {
          resultado.resultado = 'não conforme';
          resultado.erros.push(`Status ${resposta.statusCode}, esperado ${caso.status_esperado}`);
          console.log(`  ${colors.red}✗ Status ${resposta.statusCode}, esperado ${caso.status_esperado}${colors.reset}\n`);
        }
      }
    } catch (erro) {
      resultado.resultado = 'erro de execução';
      resultado.erros.push(erro.message);
      console.log(`  ${colors.red}✗ Erro: ${erro.message}${colors.reset}\n`);
    }

    this.resultados.push(resultado);
  }

  prepararRequisicao(reqTemplate) {
    const req = JSON.parse(JSON.stringify(reqTemplate)); // Deep copy
    
    // Substituir variáveis
    this.substituirVariaveis(req, this.casos.variaveis);
    this.substituirVariaveis(req, this.variaveisCapturadas);
    
    return req;
  }

  substituirVariaveis(obj, variaveis) {
    if (typeof obj !== 'object' || obj === null) return;
    
    for (const chave in obj) {
      if (typeof obj[chave] === 'string') {
        let valor = obj[chave];
        
        // Substituir {{$timestamp}}
        valor = valor.replace(/{{(\$timestamp)}}/g, Date.now());
        
        // Substituir {{nome}}
        for (const nomeVar in variaveis) {
          valor = valor.replace(new RegExp(`{{${nomeVar}}}`, 'g'), variaveis[nomeVar]);
        }
        
        obj[chave] = valor;
      } else if (typeof obj[chave] === 'object') {
        this.substituirVariaveis(obj[chave], variaveis);
      }
    }
  }

  capturarVariaveis(capturas, corpo) {
    for (const nomeVar in capturas) {
      const caminho = capturas[nomeVar];
      const valor = this.extrairDoCaminho(corpo, caminho);
      if (valor !== undefined) {
        this.variaveisCapturadas[nomeVar] = valor;
        console.log(`  📌 Capturado: ${nomeVar} = ${valor}`);
      }
    }
  }

  extrairDoCaminho(obj, caminho) {
    const partes = caminho.split('.');
    let valor = obj;
    
    for (const parte of partes) {
      if (valor && typeof valor === 'object') {
        valor = valor[parte];
      } else {
        return undefined;
      }
    }
    
    return valor;
  }

  enviarRequisicao(requisicao) {
    return new Promise((resolve, reject) => {
      const url = new URL(requisicao.caminho, this.casos.url);
      
      // Adicionar query parameters se necessário
      if (requisicao.query) {
        for (const chave in requisicao.query) {
          url.searchParams.append(chave, requisicao.query[chave]);
        }
      }

      const opcoes = {
        hostname: url.hostname,
        port: url.port,
        path: url.pathname + url.search,
        method: requisicao.metodo || 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...requisicao.headers
        }
      };

      const cliente = url.protocol === 'https:' ? https : http;
      
      const req = cliente.request(opcoes, (res) => {
        let dados = '';
        
        res.on('data', (chunk) => {
          dados += chunk;
        });
        
        res.on('end', () => {
          try {
            const corpo = dados ? JSON.parse(dados) : null;
            resolve({
              statusCode: res.statusCode,
              headers: res.headers,
              corpo: corpo
            });
          } catch (e) {
            resolve({
              statusCode: res.statusCode,
              headers: res.headers,
              corpo: null,
              erroParseJson: true
            });
          }
        });
      });

      req.on('error', reject);
      
      if (requisicao.corpo) {
        req.write(JSON.stringify(requisicao.corpo));
      } else if (requisicao.corpo_bruto) {
        req.write(requisicao.corpo_bruto);
      }
      
      req.end();
    });
  }

  salvarResultados() {
    const resumo = this.gerarResumo();
    
    const saida = {
      funcionalidade: this.casos.funcionalidade,
      url: this.casos.url,
      swagger: this.casos.swagger,
      data_execucao: new Date().toISOString(),
      resumo: resumo,
      resultados: this.resultados
    };

    fs.writeFileSync(this.saidaPath, JSON.stringify(saida, null, 2), 'utf-8');
  }

  gerarResumo() {
    const total = this.resultados.length;
    const preparacoes = this.resultados.filter(r => r.preparacao).length;
    const testes = total - preparacoes;
    const conformes = this.resultados.filter(r => r.resultado === 'conforme').length;
    const naoConformes = this.resultados.filter(r => r.resultado === 'não conforme').length;
    const naoVerificados = this.resultados.filter(r => r.resultado === 'não verificado').length;
    const naoExecutados = this.resultados.filter(r => r.resultado === 'não executado').length;
    const erros = this.resultados.filter(r => r.resultado === 'erro de execução').length;

    return {
      total_casos: total,
      preparacoes: preparacoes,
      testes: testes,
      conformes: conformes,
      nao_conformes: naoConformes,
      nao_verificados: naoVerificados,
      nao_executados: naoExecutados,
      erros_execucao: erros,
      taxa_conformidade: testes > 0 ? ((conformes / testes) * 100).toFixed(2) + '%' : 'N/A'
    };
  }
}

// Executar
const casosPath = process.argv[2] || './relatórios/casos.json';
const saidaPath = process.argv[3] || './relatórios/resultados.json';

const executor = new ExecutorTestes(casosPath, saidaPath);
executor.executar().catch(console.error);
