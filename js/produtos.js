const produtoForm = document.getElementById('produtoForm');
produtoForm.addEventListener('submit', e => {
  e.preventDefault();
  const id = produtoId.value || Storage.id('prod');
  const data = { id, nome: produtoNome.value.trim(), categoria: produtoCategoria.value.trim() || 'Geral', custo: Number(produtoCusto.value||0), preco: Number(produtoPreco.value||0) };
  const idx = state.produtos.findIndex(p=>p.id===id);
  if(idx >= 0) state.produtos[idx] = data; else state.produtos.push(data);
  persistAll(); produtoForm.reset(); produtoId.value=''; refreshAll();
});
document.getElementById('buscaProduto').addEventListener('input', renderProdutos);
function renderProdutos(){
  const q = buscaProduto.value.toLowerCase();
  const data = state.produtos.filter(p=>[p.nome,p.categoria].join(' ').toLowerCase().includes(q));
  listaProdutos.innerHTML = data.length ? data.map(p=>`<div class="item-card"><div><strong>${p.nome}</strong><small>${p.categoria}<br>Custo: ${fmtMoney(p.custo)} • Venda: ${fmtMoney(p.preco)}</small></div><div class="actions"><button class="ghost" onclick="editProduto('${p.id}')">Editar</button><button class="danger" onclick="deleteProduto('${p.id}')">Excluir</button></div></div>`).join('') : '<div class="list-empty">Nenhum produto cadastrado.</div>';
}
function editProduto(id){ const p=state.produtos.find(x=>x.id===id); if(!p)return; produtoId.value=p.id; produtoNome.value=p.nome; produtoCategoria.value=p.categoria; produtoCusto.value=p.custo; produtoPreco.value=p.preco; }
function deleteProduto(id){ if(confirm('Excluir produto?')){ state.produtos=state.produtos.filter(p=>p.id!==id); persistAll(); refreshAll(); } }
function fillProdutoSelect(){
  simProduto.innerHTML = '<option value="">Valor manual</option>' + state.produtos.map(p=>`<option value="${p.id}">${p.nome} — ${fmtMoney(p.preco)}</option>`).join('');
}
