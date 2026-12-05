import { operations } from './helpers.js';

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[char]));
}

export function createSummary(data) {
  const rows = operations.map((operation) => {
    const duration = data.metrics[`http_req_duration{operation:${operation.id}}`];
    const requests = data.metrics[`http_reqs{operation:${operation.id}}`];
    const failures = data.metrics[`http_req_failed{operation:${operation.id}}`];
    const p95 = duration && duration.values['p(95)'];
    const count = requests ? requests.values.count : 0;
    return {
      label: operation.label,
      count,
      p95: typeof p95 === 'number' ? p95 : null,
      failureRate: failures ? failures.values.rate : null,
    };
  });

  const lines = rows.map((row) =>
    `${row.label}: p95=${row.p95 === null ? 'sem dados' : `${row.p95.toFixed(2)} ms`}; requisições=${row.count}; falhas HTTP=${row.failureRate === null ? 'sem dados' : `${(row.failureRate * 100).toFixed(2)}%`}`,
  );
  const maxVus = data.metrics.vus ? data.metrics.vus.values.max : 0;
  const failedThreshold = Object.values(data.metrics).some((metric) =>
    metric.thresholds && Object.values(metric.thresholds).some((threshold) => !threshold.ok),
  );
  const passed = !failedThreshold && maxVus >= 50 && rows.every((row) =>
    row.count >= 50 && row.p95 !== null && row.p95 < 200 && row.failureRate === 0,
  );
  const table = rows.map((row) => {
    const passed = row.count >= 50 && row.p95 !== null && row.p95 < 200 && row.failureRate === 0;
    const p95 = row.p95 === null ? 'sem dados' : `${row.p95.toFixed(2)} ms`;
    const failures = row.failureRate === null ? 'sem dados' : `${(row.failureRate * 100).toFixed(2)}%`;
    return `<tr><td>${escapeHtml(row.label)}</td><td>${row.count}</td><td>${p95}</td><td>${failures}</td><td>${passed ? 'OK' : 'Falhou'}</td></tr>`;
  }).join('\n');

  const html = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Relatório de performance K6</title>
  <style>
    body { font-family: sans-serif; margin: 2rem auto; max-width: 1000px; padding: 0 1rem; }
    table { border-collapse: collapse; width: 100%; }
    th, td { border: 1px solid #ccc; padding: .6rem; text-align: left; }
    th { background: #eee; }
  </style>
</head>
<body>
  <h1>Relatório de performance K6</h1>
  <p><strong>Resultado: ${passed ? 'Aprovado' : 'Falhou'}</strong>. Máximo observado: ${maxVus} usuários virtuais.</p>
  <p>50 usuários virtuais; ramp-up de 5 segundos; carga estável de 30 segundos.
  Limite por operação: p95 &lt; 200 ms, pelo menos 50 requisições e nenhuma falha HTTP.</p>
  <p>Cadastro e compra são executados uma vez por usuário; as demais operações são repetidas.
  Os tempos incluem respostas HTTP, mas não incluem conexão ou bloqueio.</p>
  <table>
    <thead><tr><th>Operação</th><th>Requisições</th><th>p95</th><th>Falhas HTTP</th><th>Limite</th></tr></thead>
    <tbody>${table}</tbody>
  </table>
  <p>A aprovação geral também exige 50 usuários ativos, ausência de falhas HTTP e sucesso de todas as validações.</p>
</body>
</html>`;

  return {
    stdout: `\nResultado: ${passed ? 'aprovado' : 'falhou'}; máximo de usuários virtuais: ${maxVus}\nResultado por operação:\n${lines.join('\n')}\n`,
    'k6/reports/relatorio.html': html,
    'k6/reports/resultado.json': JSON.stringify(data, null, 2),
  };
}
