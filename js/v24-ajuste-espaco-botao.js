
/* =========================================================
   V24 - Remove botão flutuante indesejado no canto inferior direito
   sem afetar botões comuns da tela.
   ========================================================= */

(function(){
  function removeFloatingButton(){
    const candidates = [...document.querySelectorAll("button,.btn,a")];

    candidates.forEach(el => {
      const style = window.getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      const text = (el.textContent || "").trim();

      const isFixed = style.position === "fixed";
      const isBottomRight = rect.right > window.innerWidth - 120 && rect.bottom > window.innerHeight - 140;
      const isSmallSquare = rect.width <= 72 && rect.height <= 72;
      const isLikelyFloating = isFixed && isBottomRight && isSmallSquare;

      if(isLikelyFloating && !/início|inicio|orçamentos|orcamentos|simular|financeiro|clientes/i.test(text)){
        el.style.display = "none";
        el.style.opacity = "0";
        el.style.pointerEvents = "none";
        el.setAttribute("data-removed-floating", "true");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => setTimeout(removeFloatingButton, 300));
  document.addEventListener("click", () => setTimeout(removeFloatingButton, 150));
  window.addEventListener("resize", removeFloatingButton);
})();
