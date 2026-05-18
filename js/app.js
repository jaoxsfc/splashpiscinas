const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
const money = v => (Number(v) || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const today = () => new Date().toISOString().slice(0, 10);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const h = (value) => String(value ?? '').replace(/[&<>\"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[char]));

const icons = {
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  file:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg>',
  calculator:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01"/></svg>',
  wallet:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 7H5a3 3 0 0 0 0 6h15v6H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h15z"/><path d="M16 13h6v4h-6a2 2 0 0 1 0-4z"/></svg>',
  box:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
  timeline:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5h16M4 12h16M4 19h16"/><circle cx="8" cy="5" r="2"/><circle cx="14" cy="12" r="2"/><circle cx="10" cy="19" r="2"/></svg>',
  chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="M7 16v-5M12 16V7M17 16v-8"/></svg>'
};

const tables = {
  "CredWindow": { type: "fator", data: {3:0.3892,4:0.2995,5:0.2458,6:0.2101,7:0.1847,8:0.1657,9:0.151,10:0.1393,11:0.1297,12:0.1218,13:0.1151,14:0.1095,15:0.1046} },
  "CFM 30 dias": { type: "fator", data: {3:0.3751,4:0.2862,5:0.2329,6:0.1973,7:0.172,8:0.1532,9:0.1383,10:0.1265,11:0.117,12:0.1089,13:0.1023,14:0.0965,15:0.0915} },
  "CFM 60 dias": { type: "fator", data: {3:0.391,4:0.2986,5:0.2433,6:0.2063,7:0.1801,8:0.1602,9:0.1461,10:0.1339,11:0.123,12:0.1146,13:0.1062,14:0.0999,15:0.0947} },
  "PagSeguro": { type: "percentual", data: {1:2.99,2:4.46,3:5.15,4:5.85,5:6.54,6:7.24,7:8.25,8:8.95,9:9.64,10:10.34,11:11.03,12:11.73,13:12.42,14:13.12,15:13.81,16:14.51,17:15.2,18:15.9,19:16.59,20:17.29,21:17.98} },
  "Safra": { type: "percentual", data: {1:3.9,2:5.33,3:6.41,4:7.49,5:8.57,6:9.65,7:11.13,8:12.21,9:13.29,10:14.37,11:15.45,12:16.53,13:17.61,14:18.69,15:19.77,16:20.85,17:21.93,18:23.01,19:24.09,20:25.17,21:26.25} }
};


const WORK_STEPS = ['Projeto / alinhamento','Preparação do terreno','Escavação / base','Instalação da piscina','Hidráulica e elétrica','Acabamento','Limpeza técnica','Entrega final'];
const WORK_STATUSES = ['Em planejamento','Em execução','Aguardando cliente','Aguardando material','Pausada','Finalizada'];
const WORK_PRIORITIES = ['Normal','Alta','Urgente'];

function ensureWorkDefaults(b){
  if(!b) return b;
  b.workStep = Number(b.workStep || 1);
  b.workStatus ||= b.workStep >= WORK_STEPS.length ? 'Finalizada' : 'Em planejamento';
  b.workStart ||= b.createdAt || today();
  b.workEnd ||= '';
  b.workResponsible ||= '';
  b.workPriority ||= 'Normal';
  b.workAddress ||= store.get('clients').find(c=>c.id===b.clientId)?.address || '';
  b.workTasks ||= [];
  b.workHistory ||= [];
  b.workExtraCosts ||= [];
  return b;
}

const store = {
  data: JSON.parse(localStorage.getItem('splash-v4') || '{}'),
  save(){ localStorage.setItem('splash-v4', JSON.stringify(this.data)); renderAll(); },
  get(k){ this.data[k] ??= []; return this.data[k]; },
  set(k,v){ this.data[k] = v; this.save(); }
};
let wizardStep = 0, budgetItems = [];

function simulate(value, installments){
  value = Number(value); installments = Number(installments);
  return Object.entries(tables).map(([name, t]) => {
    const factor = t.data[installments]; if(!factor) return null;
    let total, parcela;
    if(t.type === 'fator'){ parcela = value * factor; total = parcela * installments; }
    else { total = value / (1 - factor / 100); parcela = total / installments; }
    return { name, parcela, total, juros: total - value, pct: (total/value - 1) * 100 };
  }).filter(Boolean).sort((a,b) => a.total - b.total);
}

function renderIcons(){ $$('[data-icon]').forEach(el => el.innerHTML = icons[el.dataset.icon] || ''); }
function pageName(p){ return `${p}Page`; }
function showPage(p){ const page = $('#' + pageName(p)); if(!page) return; $$('.page').forEach(x => x.classList.remove('active')); page.classList.add('active'); $$('.bottom-nav button').forEach(b => b.classList.toggle('active', b.dataset.page === p)); window.scrollTo({top:0,behavior:'smooth'}); }

function metric(label, value, extra=''){ return `<div class="metric"><span>${label}</span><strong>${value}</strong><small class="muted">${extra}</small></div>`; }
function statusTag(s){ const c = s === 'Aprovado' ? 'green' : s === 'Recusado' || s === 'Atrasado' ? 'red' : 'amber'; return `<span class="tag ${c}">${s}</span>`; }

function renderDashboard(){
  const budgets = store.get('budgets'), payments = store.get('payments'), cash = store.get('cash');
  const month = new Date().toISOString().slice(0,7);
  const approved = budgets.filter(b => b.status === 'Aprovado');
  const totalMonth = approved.filter(b => (b.createdAt||'').startsWith(month)).reduce((s,b)=>s+b.total,0);
  const open = payments.filter(p=>p.status!=='Pago').reduce((s,p)=>s+p.amount,0);
  const late = payments.filter(p=>p.status!=='Pago' && p.dueDate < today()).reduce((s,p)=>s+p.amount,0);
  const profit = approved.reduce((s,b)=>s+(b.total-(b.cost||0)),0);
  $('#metricsGrid').innerHTML = metric('Faturamento aprovado no mês', money(totalMonth), 'Orçamentos aprovados') + metric('Em aberto', money(open), 'Parcelas pendentes') + metric('Atrasados', money(late), 'Centro de inadimplência') + metric('Lucro previsto', money(profit), 'Baseado nos custos');
  $('#recentBudgets').innerHTML = budgets.slice(-5).reverse().map(b => row(`<strong>${b.title}</strong><small>${clientName(b.clientId)} • ${money(b.total)}</small>`, `${statusTag(b.status)}<button class="btn btn-light" onclick="printBudget('${b.id}')">Imprimir</button>`)).join('') || empty('Nenhum orçamento cadastrado.');
  $('#upcomingPayments').innerHTML = payments.filter(p=>p.status!=='Pago').sort((a,b)=>a.dueDate.localeCompare(b.dueDate)).slice(0,5).map(p => row(`<strong>${p.description}</strong><small>Vence em ${dateBR(p.dueDate)} • ${money(p.amount)}</small>`, `<button class="btn btn-light" onclick="markPaid('${p.id}')">Pago</button>`)).join('') || empty('Nenhuma parcela em aberto.');
}
function row(left,right=''){ return `<div class="row-card"><div>${left}</div><div class="row-actions">${right}</div></div>`; }
function empty(t){ return `<div class="row-card"><small class="muted">${t}</small></div>`; }
function dateBR(d){ return d ? d.split('-').reverse().join('/') : '-'; }
function clientName(id){ return store.get('clients').find(c=>c.id===id)?.name || 'Cliente não informado'; }

function renderClients(){
  const search = ($('#clientSearch')?.value || '').toLowerCase();
  $('#clientList').innerHTML = store.get('clients').filter(c => c.name.toLowerCase().includes(search)).map(c => row(`<strong>${c.name}</strong><small>${c.phone || 'Sem telefone'}<br>${c.address || ''}</small>`, `${c.phone ? `<a class="btn btn-light" href="https://wa.me/55${onlyNumbers(c.phone)}" target="_blank">WhatsApp</a>`:''}<button class="btn btn-soft" onclick="removeItem('clients','${c.id}')">Excluir</button>`)).join('') || empty('Nenhum cliente cadastrado.');
  const opts = '<option value="">Selecione um cliente</option>' + store.get('clients').map(c => `<option value="${c.id}">${c.name}</option>`).join('');
  $('#budgetClient').innerHTML = opts;
}
function onlyNumbers(v){ return String(v).replace(/\D/g,''); }
function fileToDataURL(file){
  return new Promise((resolve, reject) => {
    if(!file) return resolve('');
    if(!file.type.startsWith('image/')) return reject(new Error('A planta técnica precisa ser uma imagem.'));
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Não foi possível ler o arquivo.'));
    reader.readAsDataURL(file);
  });
}
function planBadge(p){ return p?.technicalPlan ? '<span class="tag green">Planta técnica cadastrada</span>' : '<span class="tag">Sem planta técnica</span>'; }

function renderProducts(){
  const search = ($('#productSearch')?.value || '').toLowerCase();
  $('#productList').innerHTML = store.get('products').filter(p => p.name.toLowerCase().includes(search)).map(p => {
    const thumb = p.technicalPlan ? `<img class="plan-thumb" src="${p.technicalPlan}" alt="Planta técnica de ${p.name}">` : '';
    return row(`<div class="product-line">${thumb}<div><strong>${p.name}</strong><small>${p.type} • Venda ${money(p.price)} • Custo ${money(p.cost)}</small><p class="muted">${p.description||''}</p>${planBadge(p)}</div></div>`, `<button class="btn btn-soft" onclick="removeItem('products','${p.id}')">Excluir</button>`);
  }).join('') || empty('Nenhum item cadastrado.');
  $('#budgetProductSelect').innerHTML = '<option value="">Selecione item</option>' + store.get('products').map(p => `<option value="${p.id}">${p.name} — ${money(p.price)}</option>`).join('');
}

function calcManualSimulation(value, installments, monthlyRate){
  value = Number(value) || 0;
  installments = Number(installments) || 1;
  monthlyRate = Number(monthlyRate) || 0;
  const rate = monthlyRate / 100;
  let parcela = value / installments;
  if(rate > 0){
    parcela = value * (rate * Math.pow(1 + rate, installments)) / (Math.pow(1 + rate, installments) - 1);
  }
  const total = parcela * installments;
  return { name:'Taxa manual', parcela, total, juros: total - value, pct: value ? (total/value - 1) * 100 : 0, monthlyRate };
}
function compactSimulationCards(results){
  const last = results.at(-1)?.name;
  return results.map((r,i)=>`<div class="sim-card ${i===0?'best':''} ${r.name===last?'worst':''}"><span class="tag ${i===0?'green':''}">${i===0?'Melhor taxa':r.name===last?'Maior custo':'Opção'}</span><h3>${r.name}</h3><strong>${money(r.parcela)}</strong><small class="muted">Total ${money(r.total)}<br>Juros ${money(r.juros)} • ${Number(r.pct||0).toFixed(2)}%</small></div>`).join('') || empty('Nenhuma tabela disponível para essa quantidade de parcelas.');
}
function renderSimulator(target='#simulationResults', value=$('#simValue')?.value, installments=$('#simInstallments')?.value){
  const el = $(target); if(!el) return;

  // Uso interno do orçamento: mantém o comparativo compacto nas etapas do assistente.
  if(target !== '#simulationResults'){
    if(!value || !installments){ el.innerHTML = ''; return; }
    el.innerHTML = compactSimulationCards(simulate(value, installments));
    return;
  }

  const grossValue = Number($('#simValue')?.value) || 0;
  const down = Number($('#simDownPayment')?.value) || 0;
  const parcels = Number($('#simInstallments')?.value) || 0;
  const mode = $('#simMode')?.value || 'tables';
  const selectedTable = $('#simTable')?.value || 'all';
  const manualRate = Number($('#simManualRate')?.value) || 0;
  const financed = Math.max(grossValue - down, 0);
  const summary = $('#simulationSummary');
  const schedule = $('#simulationSchedule');

  if(!grossValue || !parcels){
    el.innerHTML = empty('Informe valor e parcelas para simular.');
    if(summary) summary.innerHTML = '<h2>Resumo</h2><div class="empty-state">Informe o valor, entrada e parcelas para calcular.</div>';
    if(schedule) schedule.innerHTML = empty('O plano de parcelas aparecerá aqui.');
    return;
  }

  let results = [];
  if(mode === 'manual'){
    results = [calcManualSimulation(financed, parcels, manualRate)];
  }else{
    results = simulate(financed, parcels);
    if(selectedTable !== 'all') results = results.filter(r => r.name === selectedTable);
  }

  if(!results.length){
    el.innerHTML = empty('Nenhuma tabela possui taxa cadastrada para essa quantidade de parcelas.');
    if(summary) summary.innerHTML = '<h2>Resumo</h2><div class="empty-state">Tente outra quantidade de parcelas ou use taxa manual.</div>';
    if(schedule) schedule.innerHTML = empty('Sem parcelas para exibir.');
    return;
  }

  results.sort((a,b)=>a.total-b.total);
  const best = results[0];
  const worst = results.at(-1);
  const economy = results.length > 1 ? Math.max(worst.total - best.total, 0) : 0;

  if(summary){
    summary.innerHTML = `
      <h2>Resumo</h2>
      <div class="summary-lines">
        <div><span>Valor base</span><strong>${money(grossValue)}</strong></div>
        <div><span>Entrada</span><strong>${money(down)}</strong></div>
        <div><span>Valor simulado</span><strong>${money(financed)}</strong></div>
        <div><span>Melhor opção</span><strong>${best.name}</strong></div>
        <div><span>Parcela estimada</span><strong>${money(best.parcela)}</strong></div>
        <div><span>Total com taxas</span><strong>${money(down + best.total)}</strong></div>
        <div><span>Economia vs. maior custo</span><strong>${money(economy)}</strong></div>
      </div>`;
  }

  el.innerHTML = results.map((r,i)=>`
    <div class="sim-card pro ${i===0?'best':''} ${r.name===worst.name && results.length>1?'worst':''}">
      <div class="sim-card-top">
        <span class="tag ${i===0?'green':(r.name===worst.name&&results.length>1?'red':'')}">${i===0?'Melhor opção':(r.name===worst.name&&results.length>1?'Maior custo':'Opção')}</span>
        <small>${parcels}x</small>
      </div>
      <h3>${r.name}</h3>
      <strong>${money(r.parcela)}</strong>
      <div class="sim-details">
        <div><span>Total financiado</span><b>${money(r.total)}</b></div>
        <div><span>Total geral</span><b>${money(down + r.total)}</b></div>
        <div><span>Juros/taxas</span><b>${money(r.juros)}</b></div>
        <div><span>Percentual total</span><b>${Number(r.pct||0).toFixed(2)}%</b></div>
      </div>
    </div>`).join('');

  if(schedule){
    const rows = Array.from({length: parcels}, (_,i)=>`<div><span>${String(i+1).padStart(2,'0')}ª parcela</span><strong>${money(best.parcela)}</strong></div>`).join('');
    schedule.innerHTML = `<div class="installment-head"><span>Base: ${best.name}</span><strong>${parcels} parcelas</strong></div>${rows}`;
  }
}
function clearSimulation(){
  ['simValue','simDownPayment','simManualRate'].forEach(id => { const el = $('#'+id); if(el) el.value = ''; });
  const installments = $('#simInstallments'); if(installments) installments.value = 10;
  const table = $('#simTable'); if(table) table.value = 'all';
  const mode = $('#simMode'); if(mode) mode.value = 'tables';
  renderSimulator();
}
function renderBudgets(){
  $('#budgetList').innerHTML = store.get('budgets').slice().reverse().map(b => row(`<strong>${b.title}</strong><small>${clientName(b.clientId)} • ${money(b.total)} • ${b.items.length} itens<br>Criado em ${dateBR(b.createdAt)}</small>`, `${statusTag(b.status)}<button class="btn btn-light" onclick="approveBudget('${b.id}')">Aprovar</button><button class="btn btn-soft" onclick="printBudget('${b.id}')">PDF/Imprimir</button><button class="btn btn-soft" onclick="removeBudget('${b.id}')">Excluir</button>`)).join('') || empty('Nenhum orçamento criado.');
}
function monthKey(d){ return (d || today()).slice(0,7); }
function monthLabel(m){
  if(!m) return 'Mês atual';
  const [y,mo] = m.split('-');
  return new Date(Number(y), Number(mo)-1, 1).toLocaleDateString('pt-BR', {month:'long', year:'numeric'});
}
function isCurrentMonth(date, m){ return monthKey(date) === m; }
function paymentStatus(p){
  if(p.status === 'Pago') return 'Pago';
  if(p.dueDate < today()) return 'Atrasado';
  if(p.dueDate === today()) return 'Vence hoje';
  return 'Pendente';
}
function sum(arr, fn){ return arr.reduce((s,x)=>s+(Number(fn?fn(x):x)||0),0); }
function financeWhatsapp(p){
  if(!p.phone) return '';
  const msg = `Olá! Passando para lembrar sobre a parcela da Splash Piscinas: ${p.description}, no valor de ${money(p.amount)}, com vencimento em ${dateBR(p.dueDate)}.`;
  return `<a class="btn btn-soft" target="_blank" href="https://wa.me/55${onlyNumbers(p.phone)}?text=${encodeURIComponent(msg)}">Cobrar</a>`;
}
function renderFinance(){
  const payments = store.get('payments');
  const cash = store.get('cash');
  const budgets = store.get('budgets');
  const selectedMonth = $('#financeMonth')?.value || today().slice(0,7);
  const filter = $('#financeStatusFilter')?.value || 'all';
  if($('#financeMonth') && !$('#financeMonth').value) $('#financeMonth').value = selectedMonth;
  if($('#financePeriodLabel')) $('#financePeriodLabel').textContent = monthLabel(selectedMonth);

  const monthPayments = payments.filter(p => isCurrentMonth(p.dueDate, selectedMonth));
  const paidMonth = monthPayments.filter(p=>p.status==='Pago');
  const openMonth = monthPayments.filter(p=>p.status!=='Pago');
  const lateAll = payments.filter(p=>p.status!=='Pago' && p.dueDate < today());
  const dueToday = payments.filter(p=>p.status!=='Pago' && p.dueDate === today());
  const next7 = payments.filter(p=>p.status!=='Pago' && p.dueDate >= today()).sort((a,b)=>a.dueDate.localeCompare(b.dueDate)).slice(0,7);
  const cashMonth = cash.filter(c => isCurrentMonth(c.date, selectedMonth));
  const cashIn = sum(cashMonth.filter(c=>c.type==='entrada'), c=>c.amount);
  const cashOut = sum(cashMonth.filter(c=>c.type==='saida'), c=>c.amount);
  const approved = budgets.filter(b=>b.status==='Aprovado');
  const approvedMonth = approved.filter(b => isCurrentMonth(b.createdAt, selectedMonth));
  const revenueApproved = sum(approvedMonth, b=>b.total);
  const costApproved = sum(approvedMonth, b=>b.cost);
  const projectedProfit = revenueApproved - costApproved;
  const margin = revenueApproved ? (projectedProfit / revenueApproved) * 100 : 0;
  const balanceTotal = sum(cash, c=>c.type==='entrada'?c.amount:-c.amount);
  const receivableTotal = sum(openMonth, p=>p.amount);
  const paidTotal = sum(paidMonth, p=>p.amount);
  const lateTotal = sum(lateAll, p=>p.amount);

  $('#financeMetrics').innerHTML =
    metric('Recebido no mês', money(paidTotal + cashIn), 'Parcelas pagas + entradas manuais') +
    metric('A receber no mês', money(receivableTotal), 'Parcelas previstas') +
    metric('Atrasado total', money(lateTotal), `${lateAll.length} parcela(s) vencida(s)`) +
    metric('Saldo de caixa', money(balanceTotal), 'Entradas - saídas') +
    metric('Custos do mês', money(cashOut + costApproved), 'Saídas + custos previstos') +
    metric('Lucro previsto', money(projectedProfit), `Margem ${margin.toFixed(1)}%`);

  let receivables = monthPayments.slice().sort((a,b)=>a.dueDate.localeCompare(b.dueDate));
  if(filter === 'open') receivables = receivables.filter(p=>p.status!=='Pago');
  if(filter === 'late') receivables = receivables.filter(p=>paymentStatus(p)==='Atrasado');
  if(filter === 'paid') receivables = receivables.filter(p=>p.status==='Pago');

  $('#financeReceivables').innerHTML = receivables.map(p => {
    const st = paymentStatus(p);
    return row(`<strong>${p.description}</strong><small>${p.client || 'Cliente não informado'} • ${dateBR(p.dueDate)} • ${money(p.amount)}</small>`, `${statusTag(st === 'Pago' ? 'Aprovado' : st)}${p.status!=='Pago'?`<button class="btn btn-light" onclick="markPaid('${p.id}')">Pago</button>`:''}${financeWhatsapp(p)}`);
  }).join('') || empty('Nenhum recebível para o filtro selecionado.');

  $('#financeLateList').innerHTML = lateAll.sort((a,b)=>a.dueDate.localeCompare(b.dueDate)).map(p => {
    const days = Math.max(1, Math.floor((new Date(today()) - new Date(p.dueDate)) / 86400000));
    return row(`<strong>${p.client || 'Cliente não informado'}</strong><small>${p.description}<br>${days} dia(s) em atraso • ${dateBR(p.dueDate)}</small>`, `<strong>${money(p.amount)}</strong>${financeWhatsapp(p)}<button class="btn btn-light" onclick="markPaid('${p.id}')">Pago</button>`);
  }).join('') || empty('Nenhuma parcela atrasada.');

  const byType = {
    'Recebido': paidTotal + cashIn,
    'A receber': receivableTotal,
    'Custos/Saídas': cashOut + costApproved,
    'Atrasado': lateTotal
  };
  const maxChart = Math.max(...Object.values(byType), 1);
  $('#financeCashflow').innerHTML = Object.entries(byType).map(([k,v])=>`<div class="bar-row"><span>${k}</span><div><i style="width:${Math.min(100,(v/maxChart)*100)}%"></i></div><strong>${money(v)}</strong></div>`).join('');

  const expenses = {};
  cashMonth.filter(c=>c.type==='saida').forEach(c => expenses[c.category || 'Outros'] = (expenses[c.category || 'Outros'] || 0) + Number(c.amount||0));
  approvedMonth.forEach(b => expenses['Custo previsto das obras'] = (expenses['Custo previsto das obras'] || 0) + Number(b.cost||0));
  const expenseEntries = Object.entries(expenses).sort((a,b)=>b[1]-a[1]);
  $('#financeExpensesByCategory').innerHTML = expenseEntries.map(([cat,val])=>reportLine(cat, money(val))).join('') || empty('Nenhum custo registrado no período.');

  $('#financeWorksMargin').innerHTML = approved.slice().reverse().map(b => {
    const profit = Number(b.total||0) - Number(b.cost||0);
    const m = Number(b.total) ? (profit / Number(b.total)) * 100 : 0;
    return row(`<strong>${b.title}</strong><small>${clientName(b.clientId)} • Venda ${money(b.total)} • Custo ${money(b.cost)}<br>Margem prevista: ${m.toFixed(1)}%</small>`, `<strong>${money(profit)}</strong><button class="btn btn-soft" onclick="printBudget('${b.id}')">Orçamento</button>`);
  }).join('') || empty('Nenhuma obra aprovada.');

  $('#financeProjection').innerHTML =
    reportLine('Vence hoje', `${dueToday.length} parcela(s) • ${money(sum(dueToday,p=>p.amount))}`) +
    reportLine('Próximos 7 recebimentos', `${next7.length} parcela(s) • ${money(sum(next7,p=>p.amount))}`) +
    reportLine('Receita aprovada no mês', money(revenueApproved)) +
    reportLine('Lucro previsto no mês', money(projectedProfit)) +
    reportLine('Margem prevista', `${margin.toFixed(1)}%`);

  $('#cashList').innerHTML = cash.slice().reverse().slice(0,10).map(c => row(`<strong>${c.description}</strong><small>${dateBR(c.date)} • ${c.category || 'Sem categoria'} • ${c.method || 'Forma não informada'}<br>${c.notes || ''}</small>`, `<strong class="${c.type==='entrada'?'finance-positive':'finance-negative'}">${c.type==='entrada'?'+':'-'} ${money(c.amount)}</strong><button class="btn btn-soft" onclick="removeCash('${c.id}')">Excluir</button>`)).join('') || empty('Nenhum lançamento de caixa.');
}
function removeCash(id){ if(confirm('Excluir este lançamento do caixa?')) store.set('cash', store.get('cash').filter(c=>c.id!==id)); }
function exportFinanceReport(){
  const m = $('#financeMonth')?.value || today().slice(0,7);
  const payments = store.get('payments').filter(p=>isCurrentMonth(p.dueDate,m));
  const cash = store.get('cash').filter(c=>isCurrentMonth(c.date,m));
  const paid = sum(payments.filter(p=>p.status==='Pago'),p=>p.amount);
  const open = sum(payments.filter(p=>p.status!=='Pago'),p=>p.amount);
  const cashIn = sum(cash.filter(c=>c.type==='entrada'),c=>c.amount);
  const cashOut = sum(cash.filter(c=>c.type==='saida'),c=>c.amount);
  alert(`Resumo financeiro - ${monthLabel(m)}\n\nRecebido: ${money(paid + cashIn)}\nA receber: ${money(open)}\nSaídas: ${money(cashOut)}\nSaldo do período: ${money((paid + cashIn) - cashOut)}`);
}
function workProgress(b){ return Math.round(((Number(b.workStep||1)-1) / (WORK_STEPS.length-1)) * 100); }
function workExtraTotal(b){ return (b.workExtraCosts||[]).reduce((sum,c)=>sum+Number(c.amount||0),0); }
function workRealCost(b){ return Number(b.cost||0) + workExtraTotal(b); }
function workMargin(b){ return Number(b.total||0) - workRealCost(b); }
function isWorkLate(b){ return b.workEnd && b.workStatus !== 'Finalizada' && b.workEnd < today(); }
function workStatusTag(status){
  const map = { 'Finalizada':'green', 'Em execução':'blue', 'Em planejamento':'amber', 'Aguardando cliente':'amber', 'Aguardando material':'amber', 'Pausada':'red' };
  return `<span class="tag ${map[status]||''}">${status||'Em planejamento'}</span>`;
}
function renderWorks(){
  const approved = store.get('budgets').filter(b=>b.status==='Aprovado').map(ensureWorkDefaults);
  const filter = $('#workStatusFilter')?.value || 'all';
  const search = ($('#workSearch')?.value || '').toLowerCase();
  const active = approved.filter(b => b.workStatus !== 'Finalizada');
  const finished = approved.filter(b => b.workStatus === 'Finalizada');
  const late = approved.filter(isWorkLate);
  const avg = approved.length ? Math.round(approved.reduce((s,b)=>s+workProgress(b),0)/approved.length) : 0;

  const metrics = $('#worksMetrics');
  if(metrics){
    metrics.innerHTML = metric('Obras ativas', active.length, 'Em execução ou planejamento') +
      metric('Finalizadas', finished.length, 'Entregas concluídas') +
      metric('Atenção / atrasos', late.length, 'Prazo vencido ou parada') +
      metric('Progresso médio', avg + '%', 'Média das obras aprovadas');
  }

  const schedule = $('#worksSchedule');
  if(schedule){
    schedule.innerHTML = approved
      .filter(b=>b.workEnd)
      .sort((a,b)=>a.workEnd.localeCompare(b.workEnd))
      .slice(0,6)
      .map(b=>row(`<strong>${b.title}</strong><small>${clientName(b.clientId)} • entrega ${dateBR(b.workEnd)}</small>`, `${workStatusTag(b.workStatus)}`))
      .join('') || empty('Nenhuma data de entrega informada.');
  }

  const alerts = $('#worksAlerts');
  if(alerts){
    const attention = approved.filter(b => isWorkLate(b) || ['Pausada','Aguardando cliente','Aguardando material'].includes(b.workStatus));
    alerts.innerHTML = attention.slice(0,8).map(b=>row(`<strong>${b.title}</strong><small>${clientName(b.clientId)} • ${isWorkLate(b)?'prazo vencido':b.workStatus}</small>`, `${b.workEnd?dateBR(b.workEnd):'Sem prazo'}`)).join('') || empty('Nenhum ponto crítico no momento.');
  }

  const list = approved.filter(b => {
    const text = `${b.title} ${clientName(b.clientId)} ${b.workResponsible||''} ${b.workAddress||''}`.toLowerCase();
    return (filter === 'all' || b.workStatus === filter) && text.includes(search);
  });

  $('#worksList').innerHTML = list.map(b => {
    const progress = workProgress(b);
    const taskDone = (b.workTasks||[]).filter(t=>t.done).length;
    const taskTotal = (b.workTasks||[]).length;
    const history = (b.workHistory||[]).slice(-4).reverse().map(h=>`<div class="history-item"><strong>${dateBR(h.date)}</strong><span>${h.text}</span></div>`).join('') || '<small class="muted">Nenhum registro no histórico.</small>';
    const tasks = (b.workTasks||[]).map(t=>`<label class="task-item"><input type="checkbox" ${t.done?'checked':''} onchange="toggleWorkTask('${b.id}','${t.id}')"><span>${h(t.text)}</span></label>`).join('') || '<small class="muted">Nenhuma tarefa cadastrada.</small>';
    const costs = (b.workExtraCosts||[]).slice(-4).reverse().map(c=>`<div class="mini-line"><span>${h(c.description)}<small>${dateBR(c.date)} • ${h(c.category||'Extra')}</small></span><strong>${money(c.amount)}</strong></div>`).join('') || '<small class="muted">Sem custos extras lançados.</small>';

    return `<article class="work-card professional-work-card ${isWorkLate(b)?'work-late':''}">
      <div class="work-topline">
        <div>
          <small>${clientName(b.clientId)}</small>
          <h3>${h(b.title)}</h3>
        </div>
        <div class="work-tags">${workStatusTag(b.workStatus)}<span class="tag ${b.workPriority==='Urgente'?'red':b.workPriority==='Alta'?'amber':''}">${b.workPriority}</span></div>
      </div>

      <div class="work-progress-block">
        <div class="progress-head"><strong>${progress}% concluído</strong><small>${WORK_STEPS[Math.max(0, Number(b.workStep||1)-1)]}</small></div>
        <div class="progress-bar"><span style="width:${progress}%"></span></div>
        <div class="steps compact-steps">${WORK_STEPS.map((step,i)=>`<button class="step ${i < Number(b.workStep||1) ? 'done':''}" onclick="setWorkStep('${b.id}',${i+1})" title="${h(step)}">${i+1}</button>`).join('')}</div>
      </div>

      <div class="work-info-grid">
        <label><span>Status</span><select onchange="updateWorkField('${b.id}','workStatus',this.value)">${WORK_STATUSES.map(s=>`<option ${b.workStatus===s?'selected':''}>${s}</option>`).join('')}</select></label>
        <label><span>Prioridade</span><select onchange="updateWorkField('${b.id}','workPriority',this.value)">${WORK_PRIORITIES.map(s=>`<option ${b.workPriority===s?'selected':''}>${s}</option>`).join('')}</select></label>
        <label><span>Responsável</span><input value="${h(b.workResponsible)}" onchange="updateWorkField('${b.id}','workResponsible',this.value)" placeholder="Nome do responsável"></label>
        <label><span>Entrega prevista</span><input type="date" value="${b.workEnd||''}" onchange="updateWorkField('${b.id}','workEnd',this.value)"></label>
        <label class="wide-field"><span>Endereço / acesso da obra</span><input value="${h(b.workAddress)}" onchange="updateWorkField('${b.id}','workAddress',this.value)" placeholder="Endereço, acesso, referência"></label>
      </div>

      <div class="work-finance-strip">
        <div><small>Venda</small><strong>${money(b.total)}</strong></div>
        <div><small>Custo previsto</small><strong>${money(b.cost)}</strong></div>
        <div><small>Custos extras</small><strong>${money(workExtraTotal(b))}</strong></div>
        <div><small>Margem atual</small><strong>${money(workMargin(b))}</strong></div>
      </div>

      <div class="work-sections">
        <div class="work-subpanel">
          <h4>Checklist da obra <small>${taskDone}/${taskTotal}</small></h4>
          <div class="task-list">${tasks}</div>
          <div class="inline-add"><input id="task-${b.id}" placeholder="Nova tarefa: ex. Conferir casa de máquinas"><button class="btn btn-soft" onclick="addWorkTask('${b.id}')">Adicionar</button></div>
        </div>
        <div class="work-subpanel">
          <h4>Histórico operacional</h4>
          <div class="history-list">${history}</div>
          <div class="inline-add"><input id="note-${b.id}" placeholder="Registro: material entregue, etapa concluída..."><button class="btn btn-soft" onclick="addWorkHistory('${b.id}')">Registrar</button></div>
        </div>
        <div class="work-subpanel">
          <h4>Custos extras da obra</h4>
          <div class="cost-list">${costs}</div>
          <div class="inline-add cost-add"><input id="cost-desc-${b.id}" placeholder="Descrição"><input id="cost-amount-${b.id}" type="number" step="0.01" placeholder="R$"><button class="btn btn-soft" onclick="addWorkCost('${b.id}')">Lançar</button></div>
        </div>
      </div>

      <div class="work-actions">
        <button class="btn btn-light" onclick="nextWorkStep('${b.id}')">Avançar etapa</button>
        <button class="btn btn-soft" onclick="finishWork('${b.id}')">Finalizar obra</button>
        <button class="btn btn-light" onclick="printBudget('${b.id}')">Imprimir orçamento</button>
      </div>
    </article>`;
  }).join('') || empty('Aprove um orçamento para gerar uma obra automaticamente.');
}
function renderReports(){
  const budgets = store.get('budgets');
  const approved = budgets.filter(b=>b.status==='Aprovado');
  const pending = budgets.filter(b=>b.status==='Pendente');
  const refused = budgets.filter(b=>b.status==='Recusado');
  const payments = store.get('payments');
  const cash = store.get('cash');
  const total = sum(approved,b=>b.total);
  const cost = sum(approved,b=>b.cost||0);
  const profit = total - cost;
  const margin = total ? (profit/total)*100 : 0;
  const ticket = approved.length ? total/approved.length : 0;
  const paid = payments.filter(p=>p.status==='Pago');
  const open = payments.filter(p=>p.status!=='Pago');
  const late = open.filter(p=>p.dueDate < today());
  const activeWorks = approved.filter(b=>b.workStatus !== 'Finalizada');
  const finishedWorks = approved.filter(b=>b.workStatus === 'Finalizada');
  const conversion = budgets.length ? (approved.length/budgets.length)*100 : 0;

  const reportsMetrics = $('#reportsMetrics');
  if(reportsMetrics){
    reportsMetrics.innerHTML = [
      metric('Faturamento aprovado', money(total)),
      metric('Lucro previsto', money(profit)),
      metric('Conversão', conversion.toFixed(1)+'%'),
      metric('Ticket médio', money(ticket)),
      metric('Obras ativas', activeWorks.length),
      metric('Recebíveis abertos', money(sum(open,p=>p.amount))),
      metric('Atrasados', money(sum(late,p=>p.amount))),
      metric('Margem prevista', margin.toFixed(1)+'%')
    ].join('');
  }

  $('#reportCommercial').innerHTML =
    reportLine('Orçamentos criados', budgets.length) +
    reportLine('Aprovados', approved.length) +
    reportLine('Pendentes', pending.length) +
    reportLine('Recusados', refused.length) +
    reportLine('Taxa de aprovação', conversion.toFixed(1)+'%') +
    reportLine('Ticket médio aprovado', money(ticket));

  $('#reportFinance').innerHTML =
    reportLine('Faturamento aprovado', money(total)) +
    reportLine('Custo previsto', money(cost)) +
    reportLine('Lucro previsto', money(profit)) +
    reportLine('Margem prevista', margin.toFixed(1)+'%') +
    reportLine('Entradas registradas no caixa', money(sum(cash.filter(c=>c.type==='entrada'),c=>c.amount))) +
    reportLine('Saídas registradas no caixa', money(sum(cash.filter(c=>c.type==='saida'),c=>c.amount)));

  const avgProgress = activeWorks.length ? sum(activeWorks,b=>Number(b.workProgress||0))/activeWorks.length : 0;
  $('#reportWorks').innerHTML =
    reportLine('Obras geradas', approved.length) +
    reportLine('Obras em andamento', activeWorks.length) +
    reportLine('Obras finalizadas', finishedWorks.length) +
    reportLine('Progresso médio das obras ativas', avgProgress.toFixed(0)+'%') +
    reportLine('Custos extras em obras', money(sum(approved,b=>sum(b.workCosts||[],c=>c.amount))));

  $('#reportReceivables').innerHTML =
    reportLine('Parcelas geradas', payments.length) +
    reportLine('Parcelas pagas', paid.length) +
    reportLine('Parcelas em aberto', open.length) +
    reportLine('Parcelas atrasadas', late.length) +
    reportLine('Valor em aberto', money(sum(open,p=>p.amount))) +
    reportLine('Valor atrasado', money(sum(late,p=>p.amount)));

  const byCategory = {};
  cash.filter(c=>c.type==='saida').forEach(c=>{ byCategory[c.category||'Sem categoria'] = (byCategory[c.category||'Sem categoria']||0) + Number(c.amount||0); });
  const catEntries = Object.entries(byCategory).sort((a,b)=>b[1]-a[1]);
  const maxCat = Math.max(...catEntries.map(x=>x[1]),1);
  $('#reportCosts').innerHTML = catEntries.map(([cat,val])=>`<div class="bar-row"><span>${cat}</span><div><i style="width:${Math.max((val/maxCat)*100,4)}%"></i></div><strong>${money(val)}</strong></div>`).join('') || empty('Nenhum custo registrado no caixa.');

  $('#reportRanking').innerHTML = approved.slice().sort((a,b)=>b.total-a.total).slice(0,6).map((b,i)=>row(`<strong>${i+1}º ${b.title}</strong><small>${clientName(b.clientId)} • ${dateBR(b.createdAt)}</small>`, `<strong>${money(b.total)}</strong>`)).join('') || empty('Nenhum orçamento aprovado para ranquear.');
}
function reportLine(a,b){ return `<div><span>${a}</span><strong>${b}</strong></div>`; }
function renderAll(){ renderDashboard(); renderClients(); renderProducts(); renderBudgets(); renderFinance(); renderWorks(); renderReports(); renderIcons(); }

function removeItem(key,id){ if(confirm('Excluir este registro?')) store.set(key, store.get(key).filter(i=>i.id!==id)); }
function removeBudget(id){ if(confirm('Excluir orçamento e parcelas ligadas a ele?')){ store.set('budgets', store.get('budgets').filter(b=>b.id!==id)); store.set('payments', store.get('payments').filter(p=>p.budgetId!==id)); } }
function markPaid(id){
  const ps = store.get('payments');
  const p = ps.find(x=>x.id===id);
  if(p){
    p.status = 'Pago';
    p.paidAt = today();
    const already = store.get('cash').some(c => c.paymentId === id);
    if(!already){
      store.get('cash').push({id:uid(), paymentId:id, type:'entrada', category:'Recebimento de cliente', method:'Não informado', description:p.description, amount:Number(p.amount)||0, date:today(), notes:`Recebimento vinculado a ${p.client || 'cliente'}`});
    }
    store.save();
  }
}
function approveBudget(id){ const budgets = store.get('budgets'); const b = budgets.find(x=>x.id===id); if(b){ b.status='Aprovado'; ensureWorkDefaults(b); b.workStatus = b.workStatus || 'Em planejamento'; generatePayments(b); addWorkHistory(id, 'Orçamento aprovado e obra criada automaticamente.'); store.save(); } }
function nextWorkStep(id){ const b = ensureWorkDefaults(store.get('budgets').find(x=>x.id===id)); if(b){ b.workStep = Math.min(WORK_STEPS.length,(Number(b.workStep)||1)+1); b.workStatus = b.workStep >= WORK_STEPS.length ? 'Finalizada' : 'Em execução'; b.workHistory.push({id:uid(),date:today(),text:`Etapa avançada para: ${WORK_STEPS[b.workStep-1]}`}); store.save(); } }
function setWorkStep(id, step){ const b = ensureWorkDefaults(store.get('budgets').find(x=>x.id===id)); if(b){ b.workStep = Math.max(1, Math.min(WORK_STEPS.length, Number(step)||1)); b.workStatus = b.workStep >= WORK_STEPS.length ? 'Finalizada' : (b.workStatus === 'Finalizada' ? 'Em execução' : b.workStatus); b.workHistory.push({id:uid(),date:today(),text:`Etapa definida como: ${WORK_STEPS[b.workStep-1]}`}); store.save(); } }
function updateWorkField(id, field, value){ const allowed = ['workStatus','workStart','workEnd','workResponsible','workPriority','workAddress']; const b = ensureWorkDefaults(store.get('budgets').find(x=>x.id===id)); if(b && allowed.includes(field)){ b[field] = value; if(field === 'workStatus') b.workHistory.push({id:uid(),date:today(),text:`Status alterado para: ${value}`}); store.save(); } }
function addWorkHistory(id, preset){ const b = ensureWorkDefaults(store.get('budgets').find(x=>x.id===id)); if(!b) return; let text = preset; if(!text){ const input = $('#note-'+id); text = (input?.value || '').trim(); if(input) input.value = ''; } if(!text) return; b.workHistory.push({id:uid(),date:today(),text}); store.save(); }
function addWorkTask(id){ const b = ensureWorkDefaults(store.get('budgets').find(x=>x.id===id)); const input = $('#task-'+id); const text = (input?.value || '').trim(); if(b && text){ b.workTasks.push({id:uid(),text,done:false}); b.workHistory.push({id:uid(),date:today(),text:`Nova tarefa adicionada: ${text}`}); input.value=''; store.save(); } }
function toggleWorkTask(id, taskId){ const b = ensureWorkDefaults(store.get('budgets').find(x=>x.id===id)); const task = b?.workTasks?.find(t=>t.id===taskId); if(task){ task.done = !task.done; b.workHistory.push({id:uid(),date:today(),text:`Tarefa ${task.done?'concluída':'reaberta'}: ${task.text}`}); store.save(); } }
function addWorkCost(id){ const b = ensureWorkDefaults(store.get('budgets').find(x=>x.id===id)); if(!b) return; const descEl = $('#cost-desc-'+id), amountEl = $('#cost-amount-'+id); const description = (descEl?.value || '').trim(); const amount = Number(amountEl?.value || 0); if(!description || amount <= 0){ alert('Informe descrição e valor do custo extra.'); return; } b.workExtraCosts.push({id:uid(),date:today(),category:'Custo extra da obra',description,amount}); store.get('cash').push({id:uid(), type:'saida', category:'Custo extra de obra', method:'Não informado', description:`${description} — ${b.title}`, amount, date:today(), notes:`Lançado pela aba Obras`}); b.workHistory.push({id:uid(),date:today(),text:`Custo extra lançado: ${description} (${money(amount)})`}); if(descEl) descEl.value=''; if(amountEl) amountEl.value=''; store.save(); }
function finishWork(id){ const b = ensureWorkDefaults(store.get('budgets').find(x=>x.id===id)); if(b && confirm('Marcar esta obra como finalizada?')){ b.workStep = WORK_STEPS.length; b.workStatus='Finalizada'; b.workHistory.push({id:uid(),date:today(),text:'Obra marcada como finalizada.'}); store.save(); } }

function openBudgetModal(){ budgetItems.length = 0; wizardStep = 0; $('#budgetForm').reset(); $('[name="firstDueDate"]').value = today(); $('[name="validity"]').value = addDays(7); updateWizard(); renderBudgetItems(); $('#budgetModal').classList.add('open'); $('#budgetModal').setAttribute('aria-hidden','false'); }
function updateWizard(){ $$('.wizard-page').forEach((p,i)=>p.classList.toggle('active',i===wizardStep)); $$('.wizard-steps span').forEach((s,i)=>s.classList.toggle('active',i===wizardStep)); $('[data-action="prev-step"]').classList.toggle('hidden', wizardStep===0); $('[data-action="next-step"]').classList.toggle('hidden', wizardStep===3); const finalBtn = $('[data-action="finalize-budget"]'); if(finalBtn) finalBtn.classList.toggle('hidden', wizardStep!==3); renderBudgetPreview(); }
function addDays(n){ const d = new Date(); d.setDate(d.getDate()+n); return d.toISOString().slice(0,10); }
function renderBudgetItems(){ const total = budgetItems.reduce((s,i)=>s+i.price,0); $('#budgetItems').innerHTML = budgetItems.map((i,idx)=>{ const thumb = i.technicalPlan ? `<img class="plan-thumb" src="${i.technicalPlan}" alt="Planta técnica de ${i.name}">` : ''; return row(`<div class="product-line">${thumb}<div><strong>${i.name}</strong><small>${money(i.price)} • custo ${money(i.cost)}</small><br>${planBadge(i)}</div></div>`,`<button class="btn btn-soft" type="button" onclick="budgetItems.splice(${idx},1);renderBudgetItems()">Remover</button>`); }).join('') || empty('Nenhum item adicionado.'); $('#budgetTotal').textContent = money(total); $('#reviewTotal').textContent = money(total); renderBudgetPreview(); }
function renderBudgetPreview(){ const total = budgetItems.reduce((s,i)=>s+i.price,0); const down = Number($('[name="downPayment"]').value)||0; const parcels = Number($('[name="installments"]').value)||1; renderSimulator('#budgetPaymentPreview', Math.max(total-down,0), parcels); $('#reviewTotal').textContent = money(total); const plans = budgetItems.filter(i=>i.technicalPlan); const box = $('#budgetTechnicalPlans'); if(box){ box.innerHTML = plans.length ? plans.map(i=>`<div class="plan-preview-card"><strong>Planta técnica</strong><small>${i.name}</small><img src="${i.technicalPlan}" alt="Planta técnica de ${i.name}"></div>`).join('') : '<div class="row-card"><small class="muted">Nenhuma planta técnica vinculada aos itens deste orçamento.</small></div>'; } }
function addBudgetItem(){ const p = store.get('products').find(x=>x.id===$('#budgetProductSelect').value); if(p){ budgetItems.push({...p}); renderBudgetItems(); } }

function finalizeBudget(){
  const form = $('#budgetForm');
  if(!form) return;
  const f = new FormData(form);
  const total = budgetItems.reduce((s,i)=>s+Number(i.price||0),0);
  const cost = budgetItems.reduce((s,i)=>s+(Number(i.cost)||0),0);

  if(!budgetItems.length){
    wizardStep = 1;
    updateWizard();
    alert('Adicione pelo menos um item ao orçamento.');
    return;
  }

  const b = {
    id: uid(),
    clientId: f.get('clientId') || '',
    title: (f.get('title') || '').trim() || `Orçamento ${dateBR(today())}`,
    notes: f.get('notes') || '',
    items: budgetItems.map(i => ({...i})),
    total,
    cost,
    downPayment: Number(f.get('downPayment')) || 0,
    installments: Number(f.get('installments')) || 1,
    table: f.get('table') || 'Melhor opção automática',
    firstDueDate: f.get('firstDueDate') || today(),
    validity: f.get('validity') || addDays(7),
    signature: f.get('signature') || '',
    status: f.get('status') || 'Pendente',
    createdAt: today(),
    workStep: f.get('status') === 'Aprovado' ? 1 : 0
  };
  if(b.status === 'Aprovado') ensureWorkDefaults(b);

  store.get('budgets').push(b);
  if(b.status === 'Aprovado') generatePayments(b);

  budgetItems.length = 0;
  form.reset();
  const modal = $('#budgetModal');
  if(modal){ modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); }
  store.save();
  renderAll();
  showPage('orcamentos');
  alert('Orçamento finalizado e salvo com sucesso.');
}

function generatePayments(b){
  const old = store.get('payments').filter(p=>p.budgetId!==b.id);
  const client = store.get('clients').find(c=>c.id===b.clientId) || {};
  const down = Number(b.downPayment)||0;
  const installments = Number(b.installments)||1;
  const financed = Math.max(b.total-down,0);
  const chosen = b.table === 'Melhor opção automática' ? simulate(financed, installments)[0] : simulate(financed, installments).find(r=>r.name===b.table);
  const parcela = chosen ? chosen.parcela : financed/installments;
  const start = new Date(b.firstDueDate || today());
  const created=[];
  if(down>0){
    created.push({id:uid(),budgetId:b.id,description:`Entrada — ${b.title}`,amount:down,dueDate:b.createdAt,status:'Pendente',client:client.name||'',phone:client.phone||''});
  }
  for(let i=1;i<=installments;i++){
    const d = new Date(start);
    d.setMonth(d.getMonth()+i-1);
    created.push({id:uid(),budgetId:b.id,description:`Parcela ${i}/${installments} — ${b.title}`,amount:parcela,dueDate:d.toISOString().slice(0,10),status:'Pendente',client:client.name||'',phone:client.phone||''});
  }
  store.data.payments = old.concat(created);
}
function printBudget(id){
  const b = store.get('budgets').find(x=>x.id===id);
  if(!b) return;

  const c = store.get('clients').find(x=>x.id===b.clientId)||{};
  const h = (value) => String(value ?? '').replace(/[&<>"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[char]));
  const logoUrl = new URL('assets/logo-splash.png', window.location.href).href;
  const plans = b.items.filter(i=>i.technicalPlan);
  const financed = Math.max(Number(b.total||0) - Number(b.downPayment||0), 0);
  const chosen = b.table === 'Melhor opção automática' ? simulate(financed, b.installments)[0] : simulate(financed, b.installments).find(r=>r.name===b.table);
  const installmentValue = chosen ? chosen.parcela : (financed / Math.max(Number(b.installments)||1, 1));
  const finalFinancedTotal = installmentValue * (Number(b.installments)||1);
  const grandTotal = Number(b.downPayment||0) + finalFinancedTotal;

  const itemsHtml = b.items.map((i, index)=>`
    <tr>
      <td>${String(index+1).padStart(2,'0')}</td>
      <td>
        <strong>${h(i.name)}</strong>
        <span>${h(i.type || 'Item')} ${i.description ? '• ' + h(i.description) : ''}</span>
        ${i.technicalPlan ? '<em>Planta técnica anexada</em>' : ''}
      </td>
      <td>${money(Number(i.price)||0)}</td>
    </tr>
  `).join('');

  const plansHtml = plans.length ? `
    <section class="print-section page-break-avoid">
      <div class="section-heading">
        <span></span>
        <h2>Planta técnica da piscina</h2>
      </div>
      <div class="plans-grid">
        ${plans.map(i=>`
          <div class="plan-card">
            <div class="plan-title">
              <strong>${h(i.name)}</strong>
              <small>Imagem cadastrada no produto</small>
            </div>
            <img src="${i.technicalPlan}" alt="Planta técnica de ${h(i.name)}">
          </div>
        `).join('')}
      </div>
    </section>` : `
    <section class="print-section">
      <div class="section-heading"><span></span><h2>Planta técnica</h2></div>
      <div class="empty-plan">Nenhuma planta técnica foi vinculada aos itens deste orçamento.</div>
    </section>`;

  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Orçamento - ${h(b.title)}</title>
  <style>
    *{box-sizing:border-box}
    body{margin:0;background:#eef4f8;color:#0f172a;font-family:Arial,Helvetica,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
    .page{max-width:940px;margin:28px auto;background:#fff;border:1px solid #dbe6ee;border-radius:22px;box-shadow:0 24px 70px rgba(15,23,42,.14);overflow:hidden}
    .frame{margin:22px;border:2px solid #d8eaf3;border-radius:18px;overflow:hidden}
    .cover{display:flex;justify-content:space-between;gap:28px;align-items:center;padding:26px 30px;border-bottom:1px solid #e5eef4;background:linear-gradient(135deg,#ffffff 0%,#f8fcff 100%)}
    .brand img{max-width:230px;max-height:105px;object-fit:contain;display:block}.brand-fallback{display:none;font-size:32px;font-weight:900;color:#e1007a}.doc-meta{text-align:right}.doc-meta small{display:block;text-transform:uppercase;letter-spacing:.12em;font-size:11px;font-weight:800;color:#0194d3}.doc-meta h1{margin:5px 0 8px;font-size:28px}.tag{display:inline-flex;align-items:center;border-radius:999px;background:#e0f2fe;color:#0369a1;padding:8px 12px;font-size:12px;font-weight:800}.tag.pending{background:#fff7ed;color:#c2410c}.tag.approved{background:#dcfce7;color:#166534}
    .content{padding:28px 30px}.top-grid{display:grid;grid-template-columns:1.2fr .8fr;gap:16px;margin-bottom:20px}.info-card{border:1px solid #e5eef4;border-radius:16px;padding:16px;background:#fff}.info-card h2{margin:0 0 12px;font-size:15px;text-transform:uppercase;letter-spacing:.08em;color:#0f6690}.info-list{display:grid;gap:8px}.info-list div{display:flex;justify-content:space-between;gap:16px;border-bottom:1px dashed #dbe6ee;padding-bottom:7px}.info-list span{color:#64748b}.info-list strong{text-align:right}.print-section{margin-top:22px}.section-heading{display:flex;align-items:center;gap:10px;margin-bottom:12px}.section-heading span{width:6px;height:24px;border-radius:999px;background:#0194d3}.section-heading h2{margin:0;font-size:19px}table{width:100%;border-collapse:separate;border-spacing:0;border:1px solid #dbe6ee;border-radius:16px;overflow:hidden}th{background:#f1f8fc;color:#0f6690;text-transform:uppercase;letter-spacing:.08em;font-size:11px;text-align:left;padding:13px}td{padding:14px;border-top:1px solid #e8f0f5;vertical-align:top}td:first-child{width:58px;color:#64748b;font-weight:800}td:last-child{text-align:right;font-weight:900;white-space:nowrap}td span{display:block;color:#64748b;font-size:12px;margin-top:4px;line-height:1.45}td em{display:inline-block;margin-top:8px;background:#ecfeff;color:#087a8f;border:1px solid #a5f3fc;border-radius:999px;padding:5px 8px;font-size:11px;font-style:normal;font-weight:800}.totals{display:grid;grid-template-columns:1fr 310px;gap:18px;margin-top:22px}.notes{border:1px solid #dbe6ee;border-radius:16px;padding:16px;background:#fbfdff}.notes h3{margin:0 0 8px;font-size:15px}.summary{border-radius:18px;padding:18px;background:#061a3a;color:white}.summary .line{display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.14)}.summary .line:last-child{border-bottom:0}.summary span{color:#b9c8dc}.summary strong{font-size:16px}.summary .grand strong{font-size:24px}.plans-grid{display:grid;gap:16px}.plan-card{border:1px solid #dbe6ee;border-radius:18px;padding:14px;background:#fbfdff;page-break-inside:avoid}.plan-title{display:flex;justify-content:space-between;gap:12px;align-items:center;margin-bottom:12px}.plan-title small{color:#64748b}.plan-card img{width:100%;max-height:620px;object-fit:contain;border:1px solid #e5eef4;border-radius:14px;background:white}.empty-plan{border:1px dashed #bcd6e4;border-radius:16px;padding:18px;color:#64748b;background:#f8fcff}.approval{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:28px}.sign-box{border-top:1px solid #94a3b8;text-align:center;padding-top:10px;color:#475569}.footer{margin-top:28px;padding-top:14px;border-top:1px solid #e5eef4;display:flex;justify-content:space-between;color:#64748b;font-size:12px}
    @media print{body{background:white}.page{max-width:none;margin:0;border:0;border-radius:0;box-shadow:none}.frame{margin:0;border:2px solid #d8eaf3}.no-print{display:none}.page-break-avoid{page-break-inside:avoid}.plan-card{page-break-inside:avoid}.content{padding:24px}.cover{padding:22px 24px}}
    @media(max-width:720px){.page{margin:0;border-radius:0}.frame{margin:10px}.cover,.top-grid,.totals,.approval{grid-template-columns:1fr;display:grid}.doc-meta{text-align:left}.brand img{max-width:190px}}
  </style>
</head>
<body>
  <div class="page">
    <div class="frame">
      <header class="cover">
        <div class="brand">
          <img src="${logoUrl}" alt="Splash Piscinas" onerror="this.style.display='none';this.nextElementSibling.style.display='block'">
          <div class="brand-fallback">Splash Piscinas</div>
        </div>
        <div class="doc-meta">
          <small>Proposta comercial</small>
          <h1>Orçamento</h1>
          <span class="tag ${b.status === 'Aprovado' ? 'approved' : 'pending'}">${h(b.status)}</span>
        </div>
      </header>

      <main class="content">
        <div class="top-grid">
          <section class="info-card">
            <h2>Dados do cliente</h2>
            <div class="info-list">
              <div><span>Cliente</span><strong>${h(c.name || '-')}</strong></div>
              <div><span>Telefone</span><strong>${h(c.phone || '-')}</strong></div>
              <div><span>Endereço</span><strong>${h(c.address || '-')}</strong></div>
            </div>
          </section>
          <section class="info-card">
            <h2>Dados do orçamento</h2>
            <div class="info-list">
              <div><span>Título</span><strong>${h(b.title)}</strong></div>
              <div><span>Emissão</span><strong>${dateBR(b.createdAt)}</strong></div>
              <div><span>Validade</span><strong>${dateBR(b.validity)}</strong></div>
            </div>
          </section>
        </div>

        <section class="print-section">
          <div class="section-heading"><span></span><h2>Itens inclusos na proposta</h2></div>
          <table>
            <thead><tr><th>#</th><th>Descrição</th><th>Valor</th></tr></thead>
            <tbody>${itemsHtml}</tbody>
          </table>
        </section>

        ${plansHtml}

        <section class="totals">
          <div class="notes">
            <h3>Observações comerciais e operacionais</h3>
            <p>${h(b.notes || 'Sem observações adicionais.')}</p>
          </div>
          <div class="summary">
            <div class="line"><span>Subtotal dos itens</span><strong>${money(b.total)}</strong></div>
            <div class="line"><span>Entrada</span><strong>${money(b.downPayment)}</strong></div>
            <div class="line"><span>Valor financiado</span><strong>${money(financed)}</strong></div>
            <div class="line"><span>Parcelamento</span><strong>${Number(b.installments)||1}x de ${money(installmentValue)}</strong></div>
            <div class="line"><span>Tabela</span><strong>${h(chosen?.name || b.table)}</strong></div>
            <div class="line grand"><span>Total com parcelamento</span><strong>${money(grandTotal)}</strong></div>
          </div>
        </section>

        <section class="approval">
          <div class="sign-box">Splash Piscinas</div>
          <div class="sign-box">${h(b.signature || c.name || 'Cliente')}</div>
        </section>

        <footer class="footer">
          <span>Orçamento gerado pelo sistema Splash Piscinas.</span>
          <span>${new Date().toLocaleString('pt-BR')}</span>
        </footer>
      </main>
    </div>
  </div>
  <script>window.onload = () => setTimeout(() => window.print(), 300);</script>
</body>
</html>`;

  const w = window.open('', '_blank');
  if(!w){ alert('O navegador bloqueou a janela de impressão. Permita pop-ups para imprimir o orçamento.'); return; }
  w.document.open();
  w.document.write(html);
  w.document.close();
}

function seedDemo(){
  if(store.get('clients').length && !confirm('Adicionar dados de exemplo?')) return;
  store.data.clients = [{id:uid(),name:'João Martins',phone:'17999990000',address:'São José do Rio Preto - SP',notes:'Terreno com acesso lateral'}];
  store.data.products = [{id:uid(),name:'Piscina Splash 6m x 3m',type:'Piscina',cost:18000,price:32900,description:'Piscina instalada com kit básico.',technicalPlan:''},{id:uid(),name:'Cascata inox',type:'Adicional',cost:900,price:1800,description:'Acabamento premium.',technicalPlan:''},{id:uid(),name:'Iluminação LED',type:'Adicional',cost:750,price:1600,description:'Kit de iluminação.',technicalPlan:''}];
  store.data.budgets = []; store.data.payments = []; store.data.cash = []; store.save(); alert('Exemplo carregado.');
}

function bind(){
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-action]');
    if(!btn) return;
    e.preventDefault();
    const a = btn.dataset.action;

    if(a === 'show-page') return showPage(btn.dataset.page);
    if(a === 'new-budget') return openBudgetModal();
    if(a === 'close-modal'){
      const modal = $('#budgetModal');
      if(modal){ modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); }
      return;
    }
    if(a === 'simulate') return renderSimulator();
    if(a === 'clear-simulation') return clearSimulation();
    if(a === 'seed-demo') return seedDemo();
    if(a === 'export-finance') return exportFinanceReport();
    if(a === 'add-budget-item') return addBudgetItem();
    if(a === 'next-step'){
      wizardStep = Math.min(3, wizardStep + 1);
      updateWizard();
      return;
    }
    if(a === 'prev-step'){
      wizardStep = Math.max(0, wizardStep - 1);
      updateWizard();
      return;
    }
    if(a === 'finalize-budget'){
      finalizeBudget();
      return;
    }
  });
  $('#clientForm').addEventListener('submit', e => { e.preventDefault(); const f = new FormData(e.target); store.get('clients').push({id:uid(), name:f.get('name'), phone:f.get('phone'), address:f.get('address'), notes:f.get('notes'), createdAt:today()}); e.target.reset(); store.save(); });
  $('#productForm').addEventListener('submit', async e => {
    e.preventDefault();
    const f = new FormData(e.target);
    try{
      const technicalPlan = await fileToDataURL(f.get('technicalPlan'));
      store.get('products').push({id:uid(), name:f.get('name'), type:f.get('type'), cost:Number(f.get('cost'))||0, price:Number(f.get('price'))||0, description:f.get('description'), technicalPlan});
      e.target.reset(); store.save();
    }catch(err){ alert(err.message); }
  });
  $('#cashForm').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    store.get('cash').push({
      id:uid(),
      type:f.get('type'),
      category:f.get('category') || 'Outros',
      method:f.get('method') || 'Não informado',
      description:f.get('description'),
      amount:Number(f.get('amount'))||0,
      date:f.get('date')||today(),
      notes:f.get('notes') || ''
    });
    e.target.reset();
    store.save();
  });
  $('#budgetForm').addEventListener('input', renderBudgetPreview);
  $('#budgetForm').addEventListener('submit', e => { e.preventDefault(); finalizeBudget(); });
  ['clientSearch','productSearch','simValue','simDownPayment','simInstallments','simMode','simTable','simManualRate','financeMonth','financeStatusFilter','workStatusFilter','workSearch'].forEach(id => { const el = $('#'+id); if(el) el.addEventListener('input', renderAll); });
}
window.setWorkStep=setWorkStep; window.updateWorkField=updateWorkField; window.addWorkHistory=addWorkHistory; window.addWorkTask=addWorkTask; window.toggleWorkTask=toggleWorkTask; window.addWorkCost=addWorkCost; window.finishWork=finishWork; window.removeCash=removeCash; window.exportFinanceReport=exportFinanceReport; window.removeItem=removeItem; window.removeBudget=removeBudget; window.markPaid=markPaid; window.approveBudget=approveBudget; window.printBudget=printBudget; window.nextWorkStep=nextWorkStep; window.finalizeBudget=finalizeBudget; window.budgetItems=budgetItems; window.renderBudgetItems=renderBudgetItems;
bind(); renderAll();
