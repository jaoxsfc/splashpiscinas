
/* =========================================================
   V25 - Orçamentos apenas na aba correta
   - Não aplica cabeçalho em outras abas
   - Remove vazamentos visuais de versões anteriores
   ========================================================= */

(function(){
  const budgetTitleRegex = /orçamentos|orcamentos/i;
  const homeRegex = /central operacional|visão geral|visao geral|simulação financeira|simulador|financeiro|clientes|obras|relatórios|relatorios/i;

  function isVisible(el){
    if(!el) return false;
    const style = window.getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    return style.display !== "none" && style.visibility !== "hidden" && rect.width > 0 && rect.height > 0;
  }

  function isActivePage(el){
    if(!el) return false;
    if(el.classList.contains("active")) return true;
    if(el.getAttribute("aria-hidden") === "false") return true;
    if(el.style.display && el.style.display !== "none") return true;
    return isVisible(el);
  }

  function getAllPages(){
    return [...document.querySelectorAll("section,.view,.page,.tab-content,[data-page],[data-section]")];
  }

  function findBudgetPage(){
    const pages = getAllPages();

    // Primeiro: procurar uma página ativa com lista real de orçamentos
    for(const page of pages){
      const hasBudgetList = page.querySelector("#budgetsList,#budgetList,#orcamentosList,#orcamentoList");
      const text = page.textContent || "";
      const isBudget = budgetTitleRegex.test(text) || hasBudgetList;
      const isHomeLike = /central operacional|visão geral|visao geral/i.test(text);

      if(hasBudgetList && isBudget && !isHomeLike && isActivePage(page)){
        return page;
      }
    }

    // Segundo: página cujo id/data indique orçamento
    for(const page of pages){
      const identity = `${page.id || ""} ${page.dataset.page || ""} ${page.dataset.section || ""} ${page.dataset.tab || ""} ${page.className || ""}`;
      if(budgetTitleRegex.test(identity) && isActivePage(page)){
        return page;
      }
    }

    return null;
  }

  function removeBudgetUiOutsideCorrectPage(correctPage){
    document.querySelectorAll(".budget-clean-header,.budgets-clean-stack,.budgets-pro-wrap").forEach(el => {
      const page = el.closest("section,.view,.page,.tab-content,[data-page],[data-section]");
      if(page && page !== correctPage){
        el.remove();
      }
    });

    // Remove a classe aplicada indevidamente em outras abas
    document.querySelectorAll(".budgets-page-pro").forEach(page => {
      if(page !== correctPage){
        page.classList.remove("budgets-page-pro");
        page.querySelectorAll(".budget-force-hidden").forEach(el => {
          el.classList.remove("budget-force-hidden");
        });
      }
    });
  }

  function getOriginalNewButton(page){
    if(!page) return null;
    return [...page.querySelectorAll("button,.btn")].find(btn => 
      /novo orçamento|novo orcamento/i.test(btn.textContent || "") &&
      !btn.closest(".budget-clean-header")
    );
  }

  function ensureBudgetLayout(){
    const page = findBudgetPage();

    removeBudgetUiOutsideCorrectPage(page);

    if(!page) return;

    const hasList = page.querySelector("#budgetsList,#budgetList,#orcamentosList,#orcamentoList,.budget-list-pro");
    const hasCommand = page.querySelector("#budgetCommandOrcamentos");
    const hasToolbar = page.querySelector("#budgetToolbarOrcamentos");

    // Só organiza se realmente for a aba de orçamentos
    if(!hasList && !hasCommand && !hasToolbar) return;

    page.classList.add("budgets-page-pro");

    // Remove headers duplicados dentro da própria aba
    const headers = [...page.querySelectorAll(".budget-clean-header")];
    headers.slice(1).forEach(h => h.remove());

    if(!page.querySelector(".budget-clean-header")){
      const originalButton = getOriginalNewButton(page);

      const cleanHeader = document.createElement("div");
      cleanHeader.className = "budget-clean-header";
      cleanHeader.innerHTML = `
        <div>
          <small>Vendas</small>
          <h1>Orçamentos</h1>
        </div>
      `;

      const newButton = document.createElement("button");
      newButton.type = "button";
      newButton.className = "btn primary";
      newButton.textContent = "Novo orçamento";
      newButton.addEventListener("click", function(e){
        e.preventDefault();
        if(originalButton){
          originalButton.classList.remove("budget-force-hidden");
          originalButton.click();
          originalButton.classList.add("budget-force-hidden");
        }
      });

      cleanHeader.appendChild(newButton);
      page.insertBefore(cleanHeader, page.firstChild);
    }

    // Esconde títulos e botões antigos somente dentro da aba correta
    page.querySelectorAll("h1,h2").forEach(title => {
      if(budgetTitleRegex.test(title.textContent || "") && !title.closest(".budget-clean-header")){
        title.classList.add("budget-force-hidden");
        const parent = title.parentElement;
        if(parent && parent.classList.contains("section-title")){
          parent.classList.add("budget-force-hidden");
        }
      }
    });

    page.querySelectorAll("button,.btn").forEach(btn => {
      if(/novo orçamento|novo orcamento/i.test(btn.textContent || "") && !btn.closest(".budget-clean-header")){
        btn.classList.add("budget-force-hidden");
      }
    });

    // Organiza stack uma única vez
    let stack = page.querySelector(".budgets-clean-stack");
    if(!stack){
      stack = document.createElement("div");
      stack.className = "budgets-clean-stack";
      const header = page.querySelector(".budget-clean-header");
      header.insertAdjacentElement("afterend", stack);
    }

    const command = page.querySelector("#budgetCommandOrcamentos");
    const toolbar = page.querySelector("#budgetToolbarOrcamentos");
    const list = page.querySelector(".budget-list-pro,#budgetsList,#budgetList,#orcamentosList,#orcamentoList");

    if(command && command.parentElement !== stack) stack.appendChild(command);
    if(toolbar && toolbar.parentElement !== stack) stack.appendChild(toolbar);
    if(list && list.parentElement !== stack) stack.appendChild(list);
  }

  function run(){
    setTimeout(ensureBudgetLayout, 180);
  }

  document.addEventListener("DOMContentLoaded", run);

  document.addEventListener("click", function(){
    run();
  });

  window.addEventListener("hashchange", run);
  window.addEventListener("resize", run);
})();
