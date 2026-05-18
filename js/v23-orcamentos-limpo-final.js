
/* =========================================================
   V23 - Orçamentos limpo/final
   Corrige duplicidade de títulos e botões gerados pelas versões anteriores.
   ========================================================= */

(function(){
  function findBudgetPage(){
    const anchor = document.querySelector("#budgetCommandOrcamentos") ||
                   document.querySelector("#budgetToolbarOrcamentos") ||
                   document.querySelector("#budgetsList,#budgetList,#orcamentosList,#orcamentoList,.budget-list-pro");

    if(anchor){
      return anchor.closest("section,.view,.page,.tab-content,main") || anchor.parentElement;
    }

    return [...document.querySelectorAll("section,.view,.page,.tab-content")].find(section => {
      const text = section.textContent || "";
      return /orçamentos|orcamentos/i.test(text) && !/central operacional|visão geral|visao geral/i.test(text);
    });
  }

  function getOriginalNewButton(page){
    const buttons = [...page.querySelectorAll("button,.btn")];
    return buttons.find(btn => /novo orçamento|novo orcamento/i.test(btn.textContent || ""));
  }

  function cleanBudgetsPage(){
    const page = findBudgetPage();
    if(!page) return;

    page.classList.add("budgets-page-pro");

    const originalButton = getOriginalNewButton(page);

    // Remove cabeçalhos criados por versões antigas.
    page.querySelectorAll(".budgets-page-header,.budget-clean-header").forEach(el => el.remove());

    // Esconde títulos antigos duplicados.
    page.querySelectorAll("h1,h2").forEach(title => {
      if(/orçamentos|orcamentos/i.test(title.textContent || "")){
        title.classList.add("budget-force-hidden");
        const parent = title.parentElement;
        if(parent && parent.classList.contains("section-title")){
          parent.classList.add("budget-force-hidden");
        }
      }
    });

    // Esconde botões antigos de novo orçamento, mantendo handler original.
    page.querySelectorAll("button,.btn").forEach(btn => {
      if(/novo orçamento|novo orcamento/i.test(btn.textContent || "")){
        btn.classList.add("budget-force-hidden");
      }
    });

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

    const command = page.querySelector("#budgetCommandOrcamentos");
    const toolbar = page.querySelector("#budgetToolbarOrcamentos");
    const list = page.querySelector(".budget-list-pro,#budgetsList,#budgetList,#orcamentosList,#orcamentoList");

    const stack = document.createElement("div");
    stack.className = "budgets-clean-stack";

    if(command) stack.appendChild(command);
    if(toolbar) stack.appendChild(toolbar);
    if(list) stack.appendChild(list);

    page.insertBefore(cleanHeader, page.firstChild);

    if(stack.children.length){
      cleanHeader.insertAdjacentElement("afterend", stack);
    }

    // Remove wrappers antigos vazios que sobraram.
    page.querySelectorAll(".budgets-pro-wrap").forEach(wrap => {
      if(!wrap.querySelector("#budgetCommandOrcamentos,#budgetToolbarOrcamentos,.budget-list-pro,#budgetsList,#budgetList,#orcamentosList,#orcamentoList")){
        wrap.remove();
      }
    });
  }

  function run(){
    setTimeout(cleanBudgetsPage, 220);
  }

  document.addEventListener("DOMContentLoaded", run);
  document.addEventListener("click", function(e){
    const target = e.target.closest("button,a,[data-tab],[data-page]");
    const text = target ? `${target.textContent || ""} ${target.dataset.tab || ""} ${target.dataset.page || ""}` : "";
    if(/orçamento|orcamento/i.test(text)) run();
  });

  window.addEventListener("hashchange", run);
})();
