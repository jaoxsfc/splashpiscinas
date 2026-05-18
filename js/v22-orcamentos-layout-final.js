
/* =========================================================
   V22 - Reestruturação visual da aba Orçamentos
   Move o botão Novo orçamento para o cabeçalho correto e
   organiza a página em uma estrutura única.
   ========================================================= */

(function(){
  function findBudgetsPage(){
    const list = document.querySelector("#budgetsList,#budgetList,#orcamentosList,#orcamentoList,.budget-list-pro");
    if(list){
      return list.closest("section,.view,.page,.tab-content,main") || list.parentElement;
    }

    const sections = [...document.querySelectorAll("section,.view,.page,.tab-content")];
    return sections.find(section => {
      const text = section.textContent || "";
      return /orçamentos|orcamentos/i.test(text) && !/central operacional|visão geral|visao geral/i.test(text);
    });
  }

  function findNewBudgetButton(page){
    const buttons = [...page.querySelectorAll("button,.btn")];
    return buttons.find(btn => /novo orçamento|novo orcamento/i.test(btn.textContent || ""));
  }

  function buildHeader(existingButton){
    const header = document.createElement("div");
    header.className = "budgets-page-header";
    header.innerHTML = `
      <div class="budgets-page-header-text">
        <small>Vendas</small>
        <h1>Orçamentos</h1>
      </div>
    `;

    if(existingButton){
      const btnClone = existingButton.cloneNode(true);
    }

    return header;
  }

  function organize(){
    const page = findBudgetsPage();
    if(!page || page.classList.contains("budgets-page-pro")) return;

    page.classList.add("budgets-page-pro");

    const oldButton = findNewBudgetButton(page);
    const header = document.createElement("div");
    header.className = "budgets-page-header";
    header.innerHTML = `
      <div class="budgets-page-header-text">
        <small>Vendas</small>
        <h1>Orçamentos</h1>
      </div>
    `;

    if(oldButton){
      const newButton = oldButton.cloneNode(true);
      newButton.classList.add("btn");
      newButton.addEventListener("click", function(e){
        e.preventDefault();
        oldButton.click();
      });
      header.appendChild(newButton);
    }

    page.insertBefore(header, page.firstChild);

    const proWrap = page.querySelector(".budgets-pro-wrap");
    const list = page.querySelector(".budget-list-pro,#budgetsList,#budgetList,#orcamentosList,#orcamentoList");

    if(proWrap && list && proWrap.nextElementSibling !== list){
      proWrap.insertAdjacentElement("afterend", list);
    }
  }

  document.addEventListener("DOMContentLoaded", () => setTimeout(organize, 250));
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button,a,[data-tab],[data-page]");
    const txt = t ? `${t.textContent || ""} ${t.dataset.tab || ""} ${t.dataset.page || ""}` : "";
    if(/orçamento|orcamento/i.test(txt)){
      setTimeout(organize, 250);
    }
  });
})();
