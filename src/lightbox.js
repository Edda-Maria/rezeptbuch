let firstElement;
let lastElement;

function handleEscape(event) {
  if (event.key === "Escape") {
    closeLightbox();
  }
}
function handleFocusTrap(event) {
  if (event.key === "Tab") {
    if (event.shiftKey && document.activeElement === firstElement) {
      lastElement.focus();
      event.preventDefault();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      firstElement.focus();
      event.preventDefault();
    }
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
  const focusableElements = container.querySelectorAll("button");
  firstElement = focusableElements[0];
  lastElement = focusableElements[focusableElements.length - 1];
  closeBtn.addEventListener("click", closeLightbox);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) {
      closeLightbox();
    }
  });
  document.addEventListener("keydown", handleEscape);
  document.addEventListener("keydown", handleFocusTrap);

  container.classList.remove("hidden");
}

function closeLightbox() {
  const container = document.querySelector("#lightbox-container");

  container.innerHTML = "";
  document.body.style.overflow = "";
  document.removeEventListener("keydown", handleEscape);
  document.removeEventListener("keydown", handleFocusTrap);
}
