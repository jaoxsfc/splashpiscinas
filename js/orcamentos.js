const orcamentoForm = document.getElementById('orcamentoForm');
orcamentoForm.addEventListener('submit', e => {
  e.preventDefault();
  const calc = calculateTable(Number(orcValor.value||0) - Number(orcEntrada.value||0), Number(orcParcelas.value||1), orcTabela.value);
  const data = { id: Storage.id('orc'), clienteId: orcCliente.value, descricao: orcDescricao.value.trim(), valor: Number(orcValor.value||0), entrada: Number(orcEntrada.value||0), parcelas: Number(orcParcelas.value||1), tabela: orcTabela.value, status: orcStatus.value, parcela: calc?.parcela || 0, totalFinanciado: calc?.total || Number(orcValor.value||0), createdAt: new Date().toISOString() };
  state.orcamentos.push(data); persistAll(); orcamentoForm.reset(); refreshAll();
});
function fillTables(){
  const options = Object.keys(TABLES).map(n=>`<option value="${n}">${n}</option>`).join('');
  if(orcTabela.innerHTML !== options) orcTabela.innerHTML = options;
}
function renderOrcamentos(){
  listaOrcamentos.innerHTML = state.orcamentos.length ? [...state.orcamentos].reverse().map(o=>`<div class="item-card"><div><strong>${clienteNome(o.clienteId)}</strong><small>${o.status} • ${fmtMoney(o.valor)}<br>${o.parcelas}x de ${fmtMoney(o.parcela)} • ${o.tabela}</small><p>${o.descricao || ''}</p></div><div class="actions"><button class="ghost" onclick="printOrcamento('${o.id}')">Imprimir</button><button class="danger" onclick="deleteOrcamento('${o.id}')">Excluir</button></div></div>`).join('') : '<div class="list-empty">Nenhum orçamento criado.</div>';
}
function deleteOrcamento(id){ if(confirm('Excluir orçamento?')){ state.orcamentos=state.orcamentos.filter(o=>o.id!==id); persistAll(); refreshAll(); } }
function printOrcamento(id){
  const o = state.orcamentos.find(x=>x.id===id); if(!o) return;
  const w = window.open('', '_blank');
  w.document.write(`<html><head><title>Orçamento Splash Piscinas</title><style>body{font-family:Arial;padding:32px;color:#123}h1{color:#087fc0}.box{border:1px solid #ddd;padding:18px;border-radius:12px;margin:12px 0}.money{font-size:24px;font-weight:700}</style></head><body><h1>Splash Piscinas</h1><h2>Orçamento</h2><div class="box"><b>Cliente:</b> ${clienteNome(o.clienteId)}<br><b>Data:</b> ${new Date(o.createdAt).toLocaleDateString('pt-BR')}<br><b>Status:</b> ${o.status}</div><div class="box"><b>Descrição:</b><p>${o.descricao || '-'}</p></div><div class="box"><b>Valor:</b> <span class="money">${fmtMoney(o.valor)}</span><br><b>Entrada:</b> ${fmtMoney(o.entrada)}<br><b>Parcelamento:</b> ${o.parcelas}x de ${fmtMoney(o.parcela)} pela tabela ${o.tabela}<br><b>Total financiado:</b> ${fmtMoney(o.totalFinanciado)}</div><script>window.print()<\/script></body></html>`);
  w.document.close();
}
