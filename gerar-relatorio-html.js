#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

class GeradorRelatorioHTML {
  constructor(resultadosPath, saidaPath) {
    this.resultadosPath = resultadosPath;
    this.saidaPath = saidaPath;
    this.resultados = null;
  }

  gerar() {
    console.log(`Carregando resultados de ${this.resultadosPath}...`);
    this.carregarResultados();
    
    console.log(`Gerando relatório HTML...`);
    const html = this.gerarHTML();
    
    fs.writeFileSync(this.saidaPath, html, 'utf-8');
    console.log(`✓ Relatório gerado em ${this.saidaPath}`);
  }

  carregarResultados() {
    const conteudo = fs.readFileSync(this.resultadosPath, 'utf-8');
    this.resultados = JSON.parse(conteudo);
  }

  gerarHTML() {
    const { funcionalidade, resumo, data_execucao, resultados } = this.resultados;

    let htmlResultados = '';
    let htmlPreparacoes = '';

    for (const resultado of resultados) {
      if (resultado.preparacao) {
        htmlPreparacoes += this.gerarLinhaPreparacao(resultado);
      } else {
        htmlResultados += this.gerarLinhaTeste(resultado);
      }
    }

    const htmlResumo = this.gerarSecaoResumo(resumo);
    const htmlTabela = this.gerarTabelaOperacoes(resultados);

    return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Relatório JSON Schema - ${funcionalidade}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: #f5f5f5;
      color: #333;
      line-height: 1.6;
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }
    header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 40px;
      border-radius: 8px;
      margin-bottom: 30px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
    header h1 {
      font-size: 2.5em;
      margin-bottom: 10px;
    }
    header p {
      font-size: 1.1em;
      opacity: 0.9;
    }
    .resumo-cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      margin-bottom: 30px;
    }
    .card {
      background: white;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      border-left: 4px solid #667eea;
    }
    .card h3 {
      color: #667eea;
      font-size: 0.9em;
      text-transform: uppercase;
      margin-bottom: 10px;
      opacity: 0.8;
    }
    .card .valor {
      font-size: 2.5em;
      font-weight: bold;
      color: #333;
    }
    .card.sucesso { border-left-color: #10b981; }
    .card.sucesso .valor { color: #10b981; }
    .card.alerta { border-left-color: #f59e0b; }
    .card.alerta .valor { color: #f59e0b; }
    .card.erro { border-left-color: #ef4444; }
    .card.erro .valor { color: #ef4444; }
    .secao {
      background: white;
      padding: 30px;
      border-radius: 8px;
      margin-bottom: 30px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .secao h2 {
      color: #667eea;
      border-bottom: 2px solid #667eea;
      padding-bottom: 15px;
      margin-bottom: 20px;
      font-size: 1.8em;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 20px;
    }
    table th {
      background: #f0f0f0;
      padding: 15px;
      text-align: left;
      font-weight: 600;
      border-bottom: 2px solid #ddd;
      color: #667eea;
    }
    table td {
      padding: 12px 15px;
      border-bottom: 1px solid #eee;
    }
    table tr:hover { background: #f9f9f9; }
    .status-badge {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 0.85em;
      font-weight: 600;
    }
    .status-conforme {
      background: #d1fae5;
      color: #065f46;
    }
    .status-nao-conforme {
      background: #fee2e2;
      color: #991b1b;
    }
    .status-404 {
      background: #fef3c7;
      color: #92400e;
    }
    .status-401 {
      background: #fce7f3;
      color: #831843;
    }
    .status-403 {
      background: #fed7aa;
      color: #92400e;
    }
    .teste-detalhes {
      margin-bottom: 30px;
      border: 1px solid #eee;
      border-radius: 6px;
      overflow: hidden;
    }
    .teste-cabecalho {
      background: #f9f9f9;
      padding: 15px;
      border-bottom: 1px solid #eee;
      display: flex;
      justify-content: space-between;
      align-items: center;
      cursor: pointer;
    }
    .teste-cabecalho:hover { background: #f0f0f0; }
    .teste-titulo {
      flex: 1;
    }
    .teste-id {
      font-weight: bold;
      color: #667eea;
      font-size: 0.9em;
    }
    .teste-descricao {
      color: #666;
      margin-top: 5px;
      font-size: 0.95em;
    }
    .teste-corpo {
      padding: 20px;
      background: white;
      display: none;
    }
    .teste-corpo.expandido {
      display: block;
    }
    .bloco-info {
      margin-bottom: 20px;
      border-left: 3px solid #667eea;
      padding-left: 15px;
    }
    .bloco-info h4 {
      color: #667eea;
      margin-bottom: 10px;
      font-size: 1em;
    }
    .bloco-codigo {
      background: #f5f5f5;
      border: 1px solid #ddd;
      border-radius: 4px;
      padding: 15px;
      font-family: 'Courier New', monospace;
      font-size: 0.85em;
      overflow-x: auto;
      margin-top: 10px;
    }
    .erro-lista {
      list-style: none;
      margin-top: 10px;
    }
    .erro-lista li {
      padding: 8px;
      background: #fee2e2;
      border-left: 3px solid #ef4444;
      margin-bottom: 8px;
      border-radius: 4px;
      color: #991b1b;
    }
    footer {
      text-align: center;
      padding: 20px;
      color: #999;
      font-size: 0.9em;
    }
    .ikon-ok { color: #10b981; font-weight: bold; }
    .ikon-erro { color: #ef4444; font-weight: bold; }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <h1>📊 Teste de Validação JSON Schema</h1>
      <p>API de ${funcionalidade}</p>
      <p style="font-size: 0.95em; margin-top: 15px;">Executado em ${new Date(data_execucao).toLocaleString('pt-BR')}</p>
    </header>

    ${htmlResumo}

    <div class="secao">
      <h2>📋 Tabela de Operações</h2>
      ${htmlTabela}
    </div>

    ${htmlPreparacoes ? `
    <div class="secao">
      <h2>🔧 Requisições de Preparação</h2>
      ${htmlPreparacoes}
    </div>
    ` : ''}

    <div class="secao">
      <h2>🧪 Resultados Detalhados</h2>
      ${htmlResultados}
    </div>

    <footer>
      <p>Relatório gerado automaticamente pelo sistema de testes JSON Schema</p>
      <p>© 2024 - API de ${funcionalidade}</p>
    </footer>
  </div>

  <script>
    document.querySelectorAll('.teste-cabecalho').forEach(header => {
      header.addEventListener('click', function() {
        const corpo = this.nextElementSibling;
        corpo.classList.toggle('expandido');
      });
    });
  </script>
</body>
</html>`;
  }

  gerarSecaoResumo(resumo) {
    const conformidade = parseFloat(resumo.taxa_conformidade);
    const corConformidade = conformidade === 100 ? '#10b981' : conformidade >= 80 ? '#f59e0b' : '#ef4444';

    return `
    <div class="resumo-cards">
      <div class="card">
        <h3>Total de Testes</h3>
        <div class="valor">${resumo.testes}</div>
      </div>
      <div class="card sucesso">
        <h3>✓ Conformes</h3>
        <div class="valor">${resumo.conformes}</div>
      </div>
      <div class="card erro">
        <h3>✗ Não Conformes</h3>
        <div class="valor">${resumo.nao_conformes}</div>
      </div>
      <div class="card" style="border-left-color: ${corConformidade}">
        <h3>Taxa de Conformidade</h3>
        <div class="valor" style="color: ${corConformidade}">${resumo.taxa_conformidade}</div>
      </div>
    </div>`;
  }

  gerarTabelaOperacoes(resultados) {
    const testes = resultados.filter(r => !r.preparacao);
    
    let html = '<table><thead><tr><th>ID</th><th>Operação</th><th>Status Esperado</th><th>Status Recebido</th><th>Resultado</th></tr></thead><tbody>';
    
    for (const teste of testes) {
      const statusClasse = teste.resultado === 'conforme' ? 'status-conforme' : 
                          teste.resultado === 'não conforme' ? 'status-nao-conforme' : 'status-404';
      
      html += `<tr>
        <td><strong>${teste.id}</strong></td>
        <td>${teste.operacao}</td>
        <td>${teste.status_esperado}</td>
        <td>${teste.status_recebido}</td>
        <td><span class="status-badge ${statusClasse}">${teste.resultado.toUpperCase()}</span></td>
      </tr>`;
    }
    
    html += '</tbody></table>';
    return html;
  }

  gerarLinhaPreparacao(resultado) {
    return `
    <div class="teste-detalhes">
      <div class="teste-cabecalho">
        <div class="teste-titulo">
          <div class="teste-id">🔧 ${resultado.id}</div>
          <div class="teste-descricao">${resultado.titulo}</div>
        </div>
        <span style="color: #10b981; font-weight: bold;">PREPARAÇÃO OK</span>
      </div>
      <div class="teste-corpo">
        <div class="bloco-info">
          <h4>Operação</h4>
          <p>${resultado.operacao}</p>
        </div>
        <div class="bloco-info">
          <h4>Requisição Enviada</h4>
          <div class="bloco-codigo">${JSON.stringify(resultado.requisicao, null, 2)}</div>
        </div>
        <div class="bloco-info">
          <h4>Resposta Recebida</h4>
          <div class="bloco-codigo">${JSON.stringify(resultado.resposta, null, 2)}</div>
        </div>
      </div>
    </div>`;
  }

  gerarLinhaTeste(resultado) {
    const iconeResultado = resultado.resultado === 'conforme' ? '<span class="ikon-ok">✓</span>' : '<span class="ikon-erro">✗</span>';
    const classeResultado = resultado.resultado === 'conforme' ? 'status-conforme' : 'status-nao-conforme';

    let errosHTML = '';
    if (resultado.erros && resultado.erros.length > 0) {
      errosHTML = '<ul class="erro-lista">';
      for (const erro of resultado.erros) {
        errosHTML += `<li>${erro}</li>`;
      }
      errosHTML += '</ul>';
    }

    return `
    <div class="teste-detalhes">
      <div class="teste-cabecalho">
        <div class="teste-titulo">
          <div class="teste-id">${iconeResultado} ${resultado.id}</div>
          <div class="teste-descricao">${resultado.titulo}</div>
        </div>
        <span class="status-badge ${classeResultado}">${resultado.resultado.toUpperCase()}</span>
      </div>
      <div class="teste-corpo">
        <div class="bloco-info">
          <h4>Operação</h4>
          <p><strong>${resultado.operacao}</strong></p>
          <p style="color: #666; margin-top: 5px; font-size: 0.95em;">${resultado.operacao}</p>
        </div>
        
        <div class="bloco-info">
          <h4>Status Esperado vs Recebido</h4>
          <p><strong>Esperado:</strong> ${resultado.status_esperado} | <strong>Recebido:</strong> ${resultado.status_recebido}</p>
        </div>
        
        <div class="bloco-info">
          <h4>Requisição Enviada</h4>
          <div class="bloco-codigo">${JSON.stringify(resultado.requisicao, null, 2)}</div>
        </div>
        
        <div class="bloco-info">
          <h4>Resposta Recebida</h4>
          <div class="bloco-codigo">${JSON.stringify(resultado.resposta, null, 2)}</div>
        </div>
        
        ${errosHTML ? `<div class="bloco-info">
          <h4>❌ Erros Identificados</h4>
          ${errosHTML}
        </div>` : ''}
      </div>
    </div>`;
  }
}

// Executar
const resultadosPath = process.argv[2] || './relatórios/resultados.json';
const saidaPath = process.argv[3] || './relatórios/relatorio.html';

const gerador = new GeradorRelatorioHTML(resultadosPath, saidaPath);
gerador.gerar();
