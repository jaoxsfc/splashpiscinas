const clienteForm = document.getElementById('clienteForm');
clienteForm.addEventListener('submit', e => {
  e.preventDefault();
  const id = document.getElementById('clienteId').value || Storage.id('cli');
  const data = { id, nome: clienteNomeInput.value.trim(), telefone: clienteTelefone.value.trim(), endereco: clienteEndereco.value.trim(), obs: clienteObs.value.trim() };
  const idx = state.clientes.findIndex(c=>c.id===id);
  if(idx >= 0) state.clientes[idx] = data; else state.clientes.push(data);
  persistAll(); clienteForm.reset(); document.getElementById('clienteId').value=''; refreshAll();
});
const clienteNomeInput = document.getElementById('clienteNome');
document.getElementById('buscaCliente').addEventListener('input', renderClientes);
function renderClientes(){
  const q = document.getElementById('buscaCliente').value.toLowerCase();
  const lista = document.getElementById('listaClientes');
  const data = state.clientes.filter(c => [c.nome,c.telefone,c.endereco].join(' ').toLowerCase().includes(q));
  lista.innerHTML = data.length ? data.map(c=>`<div class="item-card"><div><strong>${c.nome}</strong><small>${c.telefone || 'Sem telefone'}<br>${c.endereco || 'Sem endereço'}</small></div><div class="actions"><button class="ghost" onclick="editCliente('${c.id}')">Editar</button><button class="danger" onclick="deleteCliente('${c.id}')">Excluir</button></div></div>`).join('') : '<div class="list-empty">Nenhum cliente encontrado.</div>';
}
function editCliente(id){
  const c = state.clientes.find(x=>x.id===id); if(!c) return;
  clienteId.value=c.id; clienteNomeInput.value=c.nome; clienteTelefone.value=c.telefone; clienteEndereco.value=c.endereco; clienteObs.value=c.obs;
}
function deleteCliente(id){ if(confirm('Excluir cliente?')){ state.clientes = state.clientes.filter(c=>c.id!==id); persistAll(); refreshAll(); } }
function fillClienteSelect(){
  const sel = document.getElementById('orcCliente');
  sel.innerHTML = '<option value="">Selecione um cliente</option>' + state.clientes.map(c=>`<option value="${c.id}">${c.nome}</option>`).join('');
}
