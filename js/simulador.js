document.getElementById('btnSimular').addEventListener('click', () => {
  const prod = state.produtos.find(p=>p.id===simProduto.value);
  const valor = prod ? prod.preco : Number(simValor.value || 0);
  const parcelas = Number(simParcelas.value || 0);
  if(!valor || !parcelas) return alert('Informe valor e parcelas.');
  const results = calculateAll(valor, parcelas);
  if(!results.length) return alert('Nenhuma tabela disponível para essa quantidade de parcelas.');
  const min = results[0].total, max = results[results.length-1].total;
  resultadoSimulacao.innerHTML = results.map(r=>`<article class="result-card ${r.total===min?'best':''} ${r.total===max?'worst':''}"><span class="badge">${r.total===min?'Melhor opção':r.total===max?'Maior custo':'Simulação'}</span><h3>${r.tableName}</h3><p>Parcela</p><strong class="money">${fmtMoney(r.parcela)}</strong><p>Total: <b>${fmtMoney(r.total)}</b></p><p>Juros: <b>${fmtMoney(r.juros)}</b> • ${r.pctTotal.toFixed(2)}%</p></article>`).join('');
});
