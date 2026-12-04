function handleEscape(event) {
  if (event.key === "Escape") {
    closeLightbox();
  }
}

export function openLightbox(content, recipeCategory) {
  const container = document.querySelector("#lightbox-container");

  container.innerHTML = `
    <div class="lightbox-overlay">
      <div class="lightbox-content ${recipeCategory}">
            <div class="lightbox-header">
             <button class="back-btn">
                ← Hauptgerichte
              </button>
              <button class="close-btn">✕</button>
            </div>
            <div class="lightbox-main">
              ${content}
            </div>
            <div class="lightbox-footer"></div>

        
      </div>
    </div>
  `;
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
  document.removeEventListener("keydown", handleEscape);
}
