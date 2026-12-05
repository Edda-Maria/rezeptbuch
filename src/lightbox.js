function handleEscape(event) {
  if (event.key === "Escape") {
    closeLightbox();
  }
}

export function openLightbox(content, recipeCategory) {
  const container = document.querySelector("#lightbox-container");

  container.innerHTML = `
    <div class="lightbox-overlay">
      <div class="lightbox-content ${recipeCategory}" 
      role="dialog"
      aria-modal="true">
            <div class="lightbox-header">
             <button class="back-btn">
                ← Hauptgerichte
              </button>
              <button class="close-btn" aria-label="Rezept schließen"><span aria-hidden="true">X</span></button>
            </div>
            <div class="lightbox-main">
              ${content}
            </div>
            <div class="lightbox-footer"></div>

        
      </div>
    </div>
  `;
  document.body.style.overflow = "hidden";
  const backBtn = container.querySelector(".back-btn");

  backBtn.focus();
  const overlay = container.querySelector(".lightbox-overlay");
  const closeBtn = container.querySelector(".close-btn");
  closeBtn.addEventListener("click", closeLightbox);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) {
      closeLightbox();
    }
  });
  document.addEventListener("keydown", handleEscape);

  container.classList.remove("hidden");
}

function closeLightbox() {
  const container = document.querySelector("#lightbox-container");

  container.innerHTML = "";
  document.body.style.overflow = "";
  document.removeEventListener("keydown", handleEscape);
}
