
/* =========================================================
   V26 - Remove resíduo de texto VENDAS
   ========================================================= */

(function(){
  function cleanResidualSalesLabel(){
    document.querySelectorAll(".budgets-page-pro").forEach(page => {
      [...page.children].forEach(child => {
        const text = (child.textContent || "").trim().toLowerCase();

        const isCorrectHeader = child.classList.contains("budget-clean-header");
        const isStack = child.classList.contains("budgets-clean-stack");

        if(isCorrectHeader || isStack) return;

        if(text === "vendas" || text === "vendasorçamentos" || text === "vendasorcamentos"){
          child.style.display = "none";
          child.setAttribute("data-cleaned-residual", "true");
        }

        if(child.classList.contains("section-title") && /orçamentos|orcamentos|vendas/i.test(child.textContent || "")){
          child.style.display = "none";
          child.setAttribute("data-cleaned-residual", "true");
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => setTimeout(cleanResidualSalesLabel, 250));
  document.addEventListener("click", () => setTimeout(cleanResidualSalesLabel, 200));
})();
