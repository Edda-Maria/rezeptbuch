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

function renderImage(recipe, categoryIcon) {
  if (recipe.image) {
    const img = document.createElement("img");

    img.src = recipe.image;
    img.alt = recipe.name;

    return img;
  }

  const placeholder = document.createElement("div");
  placeholder.className = "recipe-placeholder";

  placeholder.innerHTML = categoryIcon;

  return placeholder;
}

function createMetaItem(icon, value, label) {
  const item = document.createElement("p");

  const iconWrap = document.createElement("span");
  iconWrap.className = "meta-icon";
  iconWrap.innerHTML = icon;

  const labelSpan = document.createElement("span");
  labelSpan.className = "sr-only";
  labelSpan.textContent = `${label}: `;

  const valueSpan = document.createElement("span");
  valueSpan.textContent = value;

  item.append(iconWrap, labelSpan, valueSpan);

  return item;
}

function renderRecipeLightbox(recipe, activeTab = "instructions") {
  const categoryIcon = recipe.category === "cooking" ? cookingIcon : bakingIcon;

  const article = document.createElement("article");

  // Header
  const header = document.createElement("section");
  header.className = "recipe-header";

  const titleWrap = document.createElement("div");
  titleWrap.className = "recipe-title";

  const h2 = document.createElement("h2");
  h2.textContent = recipe.name;
  h2.id = "lightbox-recipe-title";

  titleWrap.append(h2);

  const visualWrap = document.createElement("div");
  visualWrap.className = "recipe-visual";
  visualWrap.append(renderImage(recipe, categoryIcon));

  header.append(titleWrap, visualWrap);

  // Metadaten
  const meta = document.createElement("section");
  meta.className = "recipe-meta";

  if (recipe.time) {
    meta.append(
      createMetaItem(iconTime, `${recipe.time} min`, "Zubereitungszeit"),
    );
  }

  if (recipe.servings) {
    meta.append(
      createMetaItem(iconServings, `${recipe.servings} Personen`, "Portionen"),
    );
  }

  if (recipe.diameter) {
    meta.append(
      createMetaItem(
        iconShapeRound,
        `${recipe.diameter} cm`,
        "Durchmesser der runden Backform",
      ),
    );
  }

  if (recipe.length && recipe.width) {
    meta.append(
      createMetaItem(
        iconShapeSquare,
        `${recipe.length} × ${recipe.width} cm`,
        "Maße der eckigen Backform",
      ),
    );
  }

  if (recipe.pieces) {
    meta.append(
      createMetaItem(iconShapePieces, `${recipe.pieces} Stück`, "Gebäckmenge"),
    );
  }

  // Navigation
  const tabs = document.createElement("section");
  tabs.className = "recipe-tabs";

  const ingredientsBtn = document.createElement("button");
  ingredientsBtn.type = "button";
  ingredientsBtn.className = "tab-btn ingredients";
  ingredientsBtn.textContent = "Zutaten";

  const instructionsBtn = document.createElement("button");
  instructionsBtn.type = "button";
  instructionsBtn.className = "tab-btn instructions";
  instructionsBtn.textContent = "Zubereitung";

  tabs.append(ingredientsBtn, instructionsBtn);

  // Inhalt
  const tabContainer = document.createElement("section");
  tabContainer.className = "recipe-tab-container";
  tabContainer.id = "recipe-tab-content";

  function showTab(tab) {
    const isIngredients = tab === "ingredients";

    ingredientsBtn.classList.toggle("active", isIngredients);
    instructionsBtn.classList.toggle("active", !isIngredients);

    ingredientsBtn.setAttribute("aria-pressed", String(isIngredients));
    instructionsBtn.setAttribute("aria-pressed", String(!isIngredients));

    tabContainer.replaceChildren();

    if (isIngredients) {
      const ingredientList = document.createElement("ul");

      recipe.ingredients.forEach((ingredient) => {
        const listItem = document.createElement("li");

        const unit = ingredient.unit === "none" ? "" : ingredient.unit;

        listItem.textContent = [ingredient.amount, unit, ingredient.name]
          .filter((value) => value !== "")
          .join(" ");

        ingredientList.append(listItem);
      });

      tabContainer.append(ingredientList);
    } else {
      tabContainer.textContent = recipe.instructions ?? "";
    }
  }

  ingredientsBtn.addEventListener("click", () => {
    showTab("ingredients");
  });

  instructionsBtn.addEventListener("click", () => {
    showTab("instructions");
  });

  showTab(activeTab);

  article.append(header, meta, tabs, tabContainer);

  openLightbox(article, recipe.category);
}

function createRecipeCard(recipe) {
  const card = document.createElement("li");
  card.tabIndex = 0;
  const categoryIcon = recipe.category === "cooking" ? cookingIcon : bakingIcon;

  const article = document.createElement("article");
  article.className = `recipe-card ${recipe.category}`;

  const content = document.createElement("div");
  content.className = "recipe-content";

  const h3 = document.createElement("h3");
  h3.textContent = recipe.name;

  const meta = document.createElement("div");
  meta.className = "recipe-meta";
  if (recipe.time) {
    meta.append(
      createMetaItem(
        iconTime,
        `${recipe.time} min`,
        `Zubereitungszeit ${recipe.time} Minuten`,
      ),
    );
  }

  content.append(h3, meta);

  const media = document.createElement("div");
  media.className = "recipe-media";

  const ingredientsBtn = document.createElement("button");
  ingredientsBtn.type = "button";
  ingredientsBtn.className = "ingredients-btn";
  ingredientsBtn.textContent = "Zutaten";

  media.append(renderImage(recipe, categoryIcon), ingredientsBtn);
  article.append(content, media);
  card.append(article);

  card.addEventListener("click", () => {
    renderRecipeLightbox(recipe);
  });

  card.addEventListener("keydown", (event) => {
    if (event.target !== card) {
      return;
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      renderRecipeLightbox(recipe);
    }
  });

  ingredientsBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    renderRecipeLightbox(recipe, "ingredients");
  });

  return card;
}
