let firstElement;
let lastElement;
let previousFocus;

function handleEscape(event) {
  if (event.key === "Escape") {
    closeLightbox();
  }
}

function handleFocusTrap(event) {
  if (event.key !== "Tab") return;

  const container = document.querySelector("#lightbox-container");

  const focusableElements = [
    ...container.querySelectorAll("button:not(:disabled)"),
  ];

  firstElement = focusableElements[0];
  lastElement = focusableElements[focusableElements.length - 1];

  if (!firstElement || !lastElement) return;

  if (!container.contains(document.activeElement)) {
    event.preventDefault();
    firstElement.focus();
    return;
  }

  if (event.shiftKey && document.activeElement === firstElement) {
    event.preventDefault();
    lastElement.focus();
  } else if (!event.shiftKey && document.activeElement === lastElement) {
    event.preventDefault();
    firstElement.focus();
  }
}

export function openLightbox(content, recipeCategory) {
  const container = document.querySelector("#lightbox-container");

  previousFocus = document.activeElement;

  container.replaceChildren();

  const overlay = document.createElement("div");
  overlay.className = "lightbox-overlay";

  const dialog = document.createElement("div");
  dialog.className = `lightbox-content ${recipeCategory}`;
  dialog.setAttribute("role", "dialog");
  dialog.setAttribute("aria-modal", "true");

  const header = document.createElement("div");
  header.className = "lightbox-header";

  const backBtn = document.createElement("button");
  backBtn.type = "button";
  backBtn.className = "back-btn";
  backBtn.textContent = "← Zurück zu den Rezepten";

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "close-btn";
  closeBtn.setAttribute("aria-label", "Rezept schließen");

  const closeIcon = document.createElement("span");
  closeIcon.setAttribute("aria-hidden", "true");
  closeIcon.textContent = "X";

  closeBtn.append(closeIcon);
  header.append(backBtn, closeBtn);

  const main = document.createElement("div");
  main.className = "lightbox-main";
  main.append(content);

  const footer = document.createElement("div");
  footer.className = "lightbox-footer";

  dialog.append(header, main, footer);
  overlay.append(dialog);
  container.append(overlay);

  container.classList.remove("hidden");
  document.body.style.overflow = "hidden";

  backBtn.addEventListener("click", closeLightbox);
  closeBtn.addEventListener("click", closeLightbox);

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", handleEscape);
  document.addEventListener("keydown", handleFocusTrap);

  backBtn.focus();
}

function closeLightbox() {
  const container = document.querySelector("#lightbox-container");

  container.classList.add("hidden");
  container.replaceChildren();

  document.body.style.overflow = "";

  document.removeEventListener("keydown", handleEscape);
  document.removeEventListener("keydown", handleFocusTrap);

  previousFocus?.focus();
}
