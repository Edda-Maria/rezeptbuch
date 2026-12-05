import { cookingIcon, bakingIcon } from "../icons.js";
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
        ${renderField("Zeit", recipe.time)}
        ${renderField("Portionen", recipe.servings)}
        ${renderField("Backform", recipe.bakingShape)}
        ${renderField("Durchmesser", recipe.diameter)}
        ${renderField("Länge", recipe.length)}
        ${renderField("Breite", recipe.width)}
        ${renderField("Stückzahl", recipe.pieces)}
    </section>
    <section class="recipe-tabs">
    <button
  class="tab-btn ingredients ${activeTab === "ingredients" ? "active" : ""}"
>
  Zutaten
</button>
<button
  class="tab-btn instructions ${activeTab === "instructions" ? "active" : ""}"
>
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
     <p> ${renderField("Zubereitungszeit", recipe.time)}</p>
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
