// -----------------------------
// Recipe Data
// -----------------------------
const recipes = [
  {
    id: 1,
    title: "Creamy Garlic Pasta",
    time: 20,
    difficulty: "easy",
    description: "Quick and creamy pasta with garlic and parmesan cheese.",
    category: "pasta"
  },
  {
    id: 2,
    title: "Vegetable Stir Fry",
    time: 25,
    difficulty: "easy",
    description: "Colorful vegetables sautéed in a savory soy-based sauce.",
    category: "salad"
  },
  {
    id: 3,
    title: "Chicken Curry",
    time: 45,
    difficulty: "medium",
    description: "Rich and aromatic curry cooked with spices and coconut milk.",
    category: "curry"
  },
  {
    id: 4,
    title: "Grilled Fish with Herbs",
    time: 35,
    difficulty: "medium",
    description: "Fresh fish marinated with herbs and grilled to perfection.",
    category: "seafood"
  },
  {
    id: 5,
    title: "Beef Biryani",
    time: 75,
    difficulty: "hard",
    description: "Layered rice dish with tender beef and aromatic spices.",
    category: "rice"
  },
  {
    id: 6,
    title: "Homemade Lasagna",
    time: 90,
    difficulty: "hard",
    description: "Classic lasagna with rich meat sauce and creamy béchamel.",
    category: "pasta"
  },
  {
    id: 7,
    title: "Avocado Toast Deluxe",
    time: 10,
    difficulty: "easy",
    description: "Toasted bread topped with smashed avocado and spices.",
    category: "breakfast"
  },
  {
    id: 8,
    title: "Chocolate Soufflé",
    time: 65,
    difficulty: "hard",
    description: "Light and airy chocolate dessert with a rich center.",
    category: "dessert"
  }
];

// -----------------------------
// DOM Selection
// -----------------------------
const recipeContainer = document.querySelector("#recipe-container");

// -----------------------------
// Create Recipe Card Function
// -----------------------------
const createRecipeCard = (recipe) => {
  return `
    <div class="recipe-card" data-id="${recipe.id}">
      <h3>${recipe.title}</h3>
      <div class="recipe-meta">
        <span>⏱️ ${recipe.time} min</span>
        <span class="difficulty ${recipe.difficulty}">
          ${recipe.difficulty}
        </span>
      </div>
      <p>${recipe.description}</p>
    </div>
  `;
};

// -----------------------------
// Render Recipes Function
// -----------------------------
const renderRecipes = (recipesArray) => {
  const recipeHTML = recipesArray
    .map(recipe => createRecipeCard(recipe))
    .join("");

  recipeContainer.innerHTML = recipeHTML;
};

// -----------------------------
// Initialize App
// -----------------------------
renderRecipes(recipes);
