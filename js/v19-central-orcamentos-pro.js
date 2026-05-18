
/* =========================================================
   V19 - Central de Orçamentos Pro
   Camada visual independente para melhorar a página de orçamentos
   sem quebrar as funções existentes.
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

  const getBudgets = () => {
    try {
      return JSON.parse(localStorage.getItem("splash_budgets") || localStorage.getItem("orcamentos") || "[]");
    } catch(e) {
      return [];
    }
  };

  const findBudgetSection = () => {
    const titles = [...document.querySelectorAll("h1,h2")];
    const title = titles.find(el => /orçamentos/i.test(el.textContent || ""));
    return title ? title.closest("section,.view,.page,main") || title.parentElement : null;
  };

  const getBudgetTotal = (b) => Number(b.total || b.valorFinal || b.valor || b.finalValue || b.totalValue || 0);
  const getBudgetClient = (b) => b.cliente || b.client || b.nomeCliente || b.customer || "Cliente não informado";
  const getBudgetDate = (b) => b.data || b.date || b.createdAt || b.criadoEm || "";
  const getBudgetTitle = (b, index) => b.titulo || b.title || `Orçamento ${index + 1}`;

  const buildKpis = (budgets) => {
    const total = budgets.length;
    const approved = budgets.filter(b => normalizeStatus(b.status) === "Aprovado").length;
    const pending = budgets.filter(b => normalizeStatus(b.status) === "Pendente").length;
    const rejected = budgets.filter(b => normalizeStatus(b.status) === "Recusado").length;
    const negotiationValue = budgets
      .filter(b => normalizeStatus(b.status) !== "Recusado")
      .reduce((sum,b) => sum + getBudgetTotal(b), 0);
    const conversion = total ? Math.round((approved / total) * 100) : 0;

    return `
      <div class="budget-command" id="budgetCommand">
        <div class="budget-kpi"><small>Orçamentos</small><strong>${total}</strong></div>
        <div class="budget-kpi"><small>Aprovados</small><strong>${approved}</strong></div>
        <div class="budget-kpi"><small>Pendentes</small><strong>${pending}</strong></div>
        <div class="budget-kpi"><small>Em negociação</small><strong>${money(negotiationValue)}</strong></div>
        <div class="budget-kpi"><small>Conversão</small><strong>${conversion}%</strong></div>
      </div>
    `;
  };

  const buildToolbar = () => `
    <div class="budget-toolbar" id="budgetToolbar">
      <input class="budget-search" id="budgetSearchPro" placeholder="Buscar por cliente, valor, status ou data..." />
      <div class="budget-filters">
        <button class="budget-chip active" data-budget-filter="Todos">Todos</button>
        <button class="budget-chip" data-budget-filter="Pendente">Pendentes</button>
        <button class="budget-chip" data-budget-filter="Aprovado">Aprovados</button>
        <button class="budget-chip" data-budget-filter="Recusado">Recusados</button>
        <button class="budget-chip" data-budget-filter="Negociação">Negociação</button>
      </div>
    </div>
  `;

  const buildCard = (b, index) => {
    const status = normalizeStatus(b.status);
    const statusClass = status.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const total = getBudgetTotal(b);
    const client = getBudgetClient(b);
    const date = getBudgetDate(b);
    const title = getBudgetTitle(b, index);
    const payment = b.pagamento || b.payment || b.formaPagamento || "Não informado";
    const installments = b.parcelas || b.installments || b.qtdParcelas || "-";
    const entry = b.entrada || b.entry || 0;
    const profit = b.lucro || b.profit || b.lucroPrevisto || 0;
    const phone = b.telefone || b.phone || b.whatsapp || "";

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
            <button class="btn secondary" type="button" onclick="window.open('https://wa.me/${String(phone).replace(/\D/g,'')}', '_blank')">WhatsApp</button>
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
  };

  const enhanceBudgets = () => {
    const section = findBudgetSection();
    if(!section) return;

    const list = document.querySelector("#budgetsList") || document.querySelector("#budgetList") || section.querySelector(".list");
    if(!list) return;

    const budgets = getBudgets();

    if(!document.querySelector("#budgetCommand")){
      const title = section.querySelector("h1,h2");
      if(title){
        title.insertAdjacentHTML("afterend", buildKpis(budgets) + buildToolbar());
      }
    }

    if(!list.classList.contains("budget-list-pro")){
      list.classList.add("budget-list-pro");
    }

    if(budgets.length){
      list.innerHTML = budgets.map(buildCard).join("");
    }else if(!list.querySelector(".budget-empty-pro")){
      list.innerHTML = `<div class="budget-empty-pro">Nenhum orçamento encontrado. Clique em Novo orçamento para criar o primeiro.</div>`;
    }

    bindBudgetFilters();
  };

  const bindBudgetFilters = () => {
    const search = document.querySelector("#budgetSearchPro");
    const chips = document.querySelectorAll(".budget-chip");
    const cards = () => [...document.querySelectorAll(".budget-card-pro")];

    const apply = () => {
      const term = (search?.value || "").toLowerCase();
      const active = document.querySelector(".budget-chip.active")?.dataset.budgetFilter || "Todos";

      cards().forEach(card => {
        const matchTerm = !term || (card.dataset.search || "").includes(term);
        const matchStatus = active === "Todos" || card.dataset.status === active;
        card.style.display = matchTerm && matchStatus ? "" : "none";
      });
    };

    search?.addEventListener("input", apply);

    chips.forEach(chip => {
      chip.addEventListener("click", () => {
        chips.forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
        apply();
      });
    });

    document.querySelectorAll(".budget-toggle").forEach(btn => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".budget-card-pro");
        card?.classList.toggle("expanded");
        btn.textContent = card?.classList.contains("expanded") ? "−" : "+";
      });
    });
  };

  const run = () => setTimeout(enhanceBudgets, 120);

  document.addEventListener("DOMContentLoaded", run);
  document.addEventListener("click", (e) => {
    const target = e.target.closest("button,[data-tab]");
    if(target && /orçamento|orcamento/i.test(target.textContent || target.dataset.tab || "")){
      run();
    }
  });

  window.addEventListener("storage", run);

  const originalSetItem = localStorage.setItem;
  localStorage.setItem = function(key, value){
    originalSetItem.apply(this, arguments);
    if(/budget|orcamento|orçamento/i.test(key)) run();
  };
})();
