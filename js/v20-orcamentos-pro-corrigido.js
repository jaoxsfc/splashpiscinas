
/* =========================================================
   V20 - Orçamentos Pro corrigido
   Agora a melhoria é aplicada somente na aba real de Orçamentos.
   ========================================================= */

(function(){
  const money = (value) => {
    const number = Number(value || 0);
    return number.toLocaleString("pt-BR", { style:"currency", currency:"BRL" });
  };

  const normalizeStatus = (status) => {
    const s = String(status || "Pendente").toLowerCase();
    if(s.includes("aprov")) return "Aprovado";
    if(s.includes("recus")) return "Recusado";
    if(s.includes("neg")) return "Negociação";
    return "Pendente";
  };

  const slug = (value) => String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  const getBudgets = () => {
    const keys = [
      "splash_budgets",
      "budgets",
      "orcamentos",
      "splash_orcamentos",
      "splashBudgets"
    ];

    for(const key of keys){
      try{
        const data = JSON.parse(localStorage.getItem(key) || "[]");
        if(Array.isArray(data) && data.length) return data;
      }catch(e){}
    }

    try{
      const data = JSON.parse(localStorage.getItem("splash_budgets") || "[]");
      return Array.isArray(data) ? data : [];
    }catch(e){
      return [];
    }
  };

  const getBudgetTotal = (b) => Number(b.total || b.valorFinal || b.valor || b.finalValue || b.totalValue || b.totalAmount || 0);
  const getBudgetClient = (b) => b.cliente || b.client || b.nomeCliente || b.customer || b.customerName || "Cliente não informado";
  const getBudgetDate = (b) => b.data || b.date || b.createdAt || b.criadoEm || "";
  const getBudgetTitle = (b, index) => b.titulo || b.title || b.codigo || `Orçamento ${index + 1}`;
  const getPhone = (b) => b.telefone || b.phone || b.whatsapp || b.celular || "";

  function findBudgetsPage(){
    const lists = [
      document.querySelector("#budgetsList"),
      document.querySelector("#budgetList"),
      document.querySelector("[data-list='budgets']"),
      document.querySelector("[data-section='budgets'] .list"),
      document.querySelector("#orcamentosList"),
      document.querySelector("#orcamentoList")
    ].filter(Boolean);

    if(lists.length){
      const list = lists[0];
      return list.closest("section,.view,.page,.tab-content,main") || list.parentElement;
    }

    const sections = [...document.querySelectorAll("section,.view,.page,.tab-content")];
    return sections.find(section => {
      const text = section.textContent || "";
      const hasBudgetTitle = /orçamentos|orcamentos/i.test(text);
      const hasBudgetButton = !![...section.querySelectorAll("button")].find(btn => /aprovar|pdf|imprimir|excluir/i.test(btn.textContent || ""));
      const isHome = /central operacional|visão geral|visao geral/i.test(text);
      return hasBudgetTitle && hasBudgetButton && !isHome;
    }) || null;
  }

  function findBudgetList(page){
    return page?.querySelector("#budgetsList,#budgetList,#orcamentosList,#orcamentoList,.list") || null;
  }

  function buildKpis(budgets){
    const total = budgets.length;
    const approved = budgets.filter(b => normalizeStatus(b.status) === "Aprovado").length;
    const pending = budgets.filter(b => normalizeStatus(b.status) === "Pendente").length;
    const negotiationValue = budgets
      .filter(b => normalizeStatus(b.status) !== "Recusado")
      .reduce((sum,b) => sum + getBudgetTotal(b), 0);
    const conversion = total ? Math.round((approved / total) * 100) : 0;

    return `
      <div class="budget-command" id="budgetCommandOrcamentos">
        <div class="budget-kpi"><small>Orçamentos</small><strong>${total}</strong></div>
        <div class="budget-kpi"><small>Aprovados</small><strong>${approved}</strong></div>
        <div class="budget-kpi"><small>Pendentes</small><strong>${pending}</strong></div>
        <div class="budget-kpi"><small>Em negociação</small><strong>${money(negotiationValue)}</strong></div>
        <div class="budget-kpi"><small>Conversão</small><strong>${conversion}%</strong></div>
      </div>
    `;
  }

  function buildToolbar(){
    return `
      <div class="budget-toolbar" id="budgetToolbarOrcamentos">
        <input class="budget-search" id="budgetSearchPro" placeholder="Buscar por cliente, valor, status ou data..." />
        <div class="budget-filters">
          <button class="budget-chip active" data-budget-filter="Todos" type="button">Todos</button>
          <button class="budget-chip" data-budget-filter="Pendente" type="button">Pendentes</button>
          <button class="budget-chip" data-budget-filter="Aprovado" type="button">Aprovados</button>
          <button class="budget-chip" data-budget-filter="Recusado" type="button">Recusados</button>
          <button class="budget-chip" data-budget-filter="Negociação" type="button">Negociação</button>
        </div>
      </div>
    `;
  }

  function buildCard(b, index){
    const status = normalizeStatus(b.status);
    const statusClass = slug(status);
    const total = getBudgetTotal(b);
    const client = getBudgetClient(b);
    const date = getBudgetDate(b);
    const title = getBudgetTitle(b, index);
    const payment = b.pagamento || b.payment || b.formaPagamento || "Não informado";
    const installments = b.parcelas || b.installments || b.qtdParcelas || "-";
    const entry = b.entrada || b.entry || 0;
    const profit = b.lucro || b.profit || b.lucroPrevisto || 0;
    const phone = getPhone(b);
    const wa = String(phone).replace(/\D/g,'');

    return `
      <article class="budget-card-pro" data-status="${status}" data-search="${`${client} ${title} ${status} ${total} ${date}`.toLowerCase()}">
        <div class="budget-main-info">
          <div class="budget-thumb">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M4 19h16"></path><path d="M6 17c2-2 4-2 6 0s4 2 6 0"></path><path d="M6 13c2-2 4-2 6 0s4 2 6 0"></path>
            </svg>
          </div>
          <div>
            <div class="budget-title-line">
              <strong>${title}</strong>
              <span class="budget-status ${statusClass}">${status}</span>
            </div>
            <div class="budget-meta">
              <span>${client}</span>
              <span>${date || "Sem data"}</span>
              <span>${phone ? "WhatsApp: " + phone : "Sem telefone"}</span>
            </div>
          </div>
        </div>

        <div class="budget-side">
          <div class="budget-value-box">
            <small>Valor final</small>
            <strong>${money(total)}</strong>
          </div>
          <div class="budget-actions-menu">
            <button class="btn secondary budget-toggle" type="button" title="Ver detalhes">+</button>
            <button class="btn secondary" type="button" onclick="window.print()">PDF</button>
            <button class="btn secondary" type="button" ${wa ? `onclick="window.open('https://wa.me/${wa}', '_blank')"` : ""}>WhatsApp</button>
          </div>
        </div>

        <div class="budget-preview">
          <div class="preview-item"><small>Forma de pagamento</small><strong>${payment}</strong></div>
          <div class="preview-item"><small>Entrada</small><strong>${money(entry)}</strong></div>
          <div class="preview-item"><small>Parcelas</small><strong>${installments}</strong></div>
          <div class="preview-item"><small>Lucro previsto</small><strong>${money(profit)}</strong></div>
        </div>
      </article>
    `;
  }

  function enhanceBudgetsPage(){
    const page = findBudgetsPage();
    if(!page) return;

    const list = findBudgetList(page);
    if(!list) return;

    // Remove inserções erradas da tela inicial, caso tenham ficado da V19
    const homeWrong = [...document.querySelectorAll("#budgetCommand, #budgetToolbar")];
    homeWrong.forEach(el => {
      const parentText = el.closest("section,.view,.page,main")?.textContent || "";
      if(/central operacional|visão geral|visao geral/i.test(parentText)) el.remove();
    });

    const budgets = getBudgets();

    if(!page.querySelector("#budgetCommandOrcamentos")){
      const title = [...page.querySelectorAll("h1,h2")].find(el => /orçamentos|orcamentos/i.test(el.textContent || ""));
      const anchor = title?.parentElement || list;
      if(title){
        title.insertAdjacentHTML("afterend", `<div class="budgets-pro-wrap">${buildKpis(budgets)}${buildToolbar()}</div>`);
      }else{
        list.insertAdjacentHTML("beforebegin", `<div class="budgets-pro-wrap">${buildKpis(budgets)}${buildToolbar()}</div>`);
      }
    }else{
      page.querySelector("#budgetCommandOrcamentos").outerHTML = buildKpis(budgets);
    }

    list.classList.add("budget-list-pro");

    if(budgets.length){
      list.innerHTML = budgets.map(buildCard).join("");
    }else{
      list.innerHTML = `<div class="budget-empty-pro">Nenhum orçamento encontrado. Clique em Novo orçamento para criar o primeiro.</div>`;
    }

    bindBudgetFilters(page);
  }

  function bindBudgetFilters(page){
    const search = page.querySelector("#budgetSearchPro");
    const chips = [...page.querySelectorAll(".budget-chip")];

    function cards(){
      return [...page.querySelectorAll(".budget-card-pro")];
    }

    function apply(){
      const term = (search?.value || "").toLowerCase();
      const active = page.querySelector(".budget-chip.active")?.dataset.budgetFilter || "Todos";

      cards().forEach(card => {
        const matchTerm = !term || (card.dataset.search || "").includes(term);
        const matchStatus = active === "Todos" || card.dataset.status === active;
        card.style.display = matchTerm && matchStatus ? "" : "none";
      });
    }

    search?.addEventListener("input", apply);

    chips.forEach(chip => {
      chip.addEventListener("click", () => {
        chips.forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
        apply();
      });
    });

    page.querySelectorAll(".budget-toggle").forEach(btn => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".budget-card-pro");
        card?.classList.toggle("expanded");
        btn.textContent = card?.classList.contains("expanded") ? "−" : "+";
      });
    });
  }

  function run(){
    setTimeout(enhanceBudgetsPage, 160);
  }

  document.addEventListener("DOMContentLoaded", run);
  document.addEventListener("click", (e) => {
    const target = e.target.closest("button,a,[data-tab],[data-page],[data-section]");
    const text = target ? `${target.textContent || ""} ${target.dataset.tab || ""} ${target.dataset.page || ""} ${target.dataset.section || ""}` : "";
    if(/orçamento|orcamento/i.test(text)) run();
  });

  window.addEventListener("hashchange", run);

  const originalSetItem = localStorage.setItem;
  localStorage.setItem = function(key, value){
    originalSetItem.apply(this, arguments);
    if(/budget|orcamento|orçamento/i.test(key)) run();
  };
})();
