import {
  cookingIcon,
  bakingIcon,
  iconServings,
  iconShapePieces,
  iconShapeRound,
  iconShapeSquare,
  iconTime,
} from "../icons.js";
import { openLightbox } from "../lightbox.js";

export function renderRecipes(recipes) {
  const recipeList = document.querySelector("#recipes");

  recipeList.innerHTML = "";
  recipes.forEach((recipe) => {
    const card = createRecipeCard(recipe);
    recipeList.append(card);
  });
}

function renderField(label, value) {
  return value ? `<p>${label}: ${value}</p>` : "";
}

function renderImage(recipe, categoryIcon) {
  return recipe.image
    ? `<img src="${recipe.image}" alt="${recipe.name}">`
    : `<div class="recipe-placeholder">${categoryIcon}</div>`;
}

function renderRecipeLightbox(recipe, activeTab = "instructions") {
  const categoryIcon = recipe.category === "cooking" ? cookingIcon : bakingIcon;

  openLightbox(
    `
  <article>
    <section class="recipe-header">
      <div class="recipe-title">
        <h2>${recipe.name}</h2>
      </div>
      <div class="recipe-visual">
        ${renderImage(recipe, categoryIcon)}
      </div>
    </section>
    <section class="recipe-meta">
      ${recipe.time ? `<p aria-label="Zubereitungszeit ${recipe.time} Minuten"><span class="meta-icon">${iconTime}</span> ${recipe.time} min</p>` : ""}
      ${recipe.servings ? `<p aria-label="Portionen ${recipe.servings} Personen"><span class="meta-icon">${iconServings}</span> ${recipe.servings} Personen</p>` : ""}
      ${recipe.diameter ? `<p aria-label="Durchmesser Runde Backform ${recipe.diameter} Zentimeter"><span class="meta-icon">${iconShapeRound}</span> ${recipe.diameter} cm</p>` : ""}
      ${
        recipe.length && recipe.width
          ? `<p aria-label="Länge Eckige Backform ${recipe.length} mal Breite ${recipe.width} Zentimeter">
        <span class="meta-icon">${iconShapeSquare}</span>
        ${recipe.length} × ${recipe.width} cm

        </p>`
          : ""
      }
      ${recipe.pieces ? `<p aria-label="Gebäck Menge"><span class="meta-icon">${iconShapePieces}</span> ${recipe.pieces} Stück</p>` : ""}
    </section>
    <section class="recipe-tabs">
      <button
        class="tab-btn ingredients ${activeTab === "ingredients" ? "active" : ""}">
        Zutaten
      </button>
      <button
        class="tab-btn instructions ${activeTab === "instructions" ? "active" : ""}">
        Zubereitung
      </button>
    </section>
    <section class=" recipe-tab-container">
      ${activeTab === "ingredients" ? recipe.ingredients : recipe.instructions}
    </section>
  </article>
  `,
    recipe.category,
  );
  const ingredientsTab = document.querySelector(".ingredients");

  const instructionsTab = document.querySelector(".instructions");

  ingredientsTab?.addEventListener("click", () => {
    renderRecipeLightbox(recipe, "ingredients");
  });
  instructionsTab?.addEventListener("click", () => {
    renderRecipeLightbox(recipe, "instructions");
  });
}

function createRecipeCard(recipe) {
  const card = document.createElement("li");
  card.tabIndex = 0;
  const categoryIcon = recipe.category === "cooking" ? cookingIcon : bakingIcon;

  card.innerHTML = `
  <article class="recipe-card ${recipe.category}">
    <div class="recipe-content">
     <h3>${recipe.name}</h3>
     <div class="recipe-meta">
        ${recipe.time ? `<p aria-label="Zubereitungszeit ${recipe.time} Minuten"><span class="meta-icon">${iconTime}</span> ${recipe.time} min</p>` : ""}</div>
    </div>
    <div class="recipe-media">
      ${renderImage(recipe, categoryIcon)}
      <button class="ingredients-btn">Zutaten</button>

    </article>
  `;
  card.addEventListener("click", () => {
    renderRecipeLightbox(recipe);
  });
  card.addEventListener("keydown", (event) => {
    if (event.target !== card) {
      return;
    }
    if (event.key === "Enter") {
      renderRecipeLightbox(recipe);
    }
  });

  const ingredients = card.querySelector(".ingredients-btn");
  ingredients.addEventListener("click", (event) => {
    event.stopPropagation();
    renderRecipeLightbox(recipe, "ingredients");
  });
  return card;
}
