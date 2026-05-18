function renderFinanceiro(){
  const aprovados = state.orcamentos.filter(o=>o.status==='Aprovado');
  const pendentes = state.orcamentos.filter(o=>o.status==='Pendente');
  finAprovado.textContent = fmtMoney(aprovados.reduce((s,o)=>s+o.valor,0));
  finPendente.textContent = fmtMoney(pendentes.reduce((s,o)=>s+o.valor,0));
  finRecebido.textContent = fmtMoney(aprovados.reduce((s,o)=>s+o.entrada,0));
  financeiroLista.innerHTML = state.orcamentos.length ? [...state.orcamentos].reverse().map(o=>`<div class="item-card"><div><strong>${clienteNome(o.clienteId)}</strong><small>${o.status} • ${fmtMoney(o.valor)} • Entrada ${fmtMoney(o.entrada)}<br>Previsão: ${o.parcelas} parcela(s) de ${fmtMoney(o.parcela)}</small></div></div>`).join('') : '<div class="list-empty">Sem movimentações financeiras ainda.</div>';
}
