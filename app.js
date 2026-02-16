// ---------- Recipe Data ----------
const recipes = [
  { title: "Pasta", difficulty: "easy", time: 20 },
  { title: "Burger", difficulty: "easy", time: 25 },
  { title: "Biryani", difficulty: "hard", time: 60 },
  { title: "Salad", difficulty: "easy", time: 10 },
  { title: "Pizza", difficulty: "medium", time: 40 },
  { title: "Paneer Curry", difficulty: "medium", time: 35 },
  { title: "Cake", difficulty: "hard", time: 50 },
  { title: "Sandwich", difficulty: "easy", time: 15 }
];

// ---------- State ----------
let currentFilter = "all";
let currentSort = "none";

// ---------- DOM ----------
const recipeContainer = document.getElementById("recipe-container");
const filterButtons = document.querySelectorAll("[data-filter]");
const sortButtons = document.querySelectorAll("[data-sort]");

// ---------- Render ----------
function renderRecipes(recipesArray) {
  recipeContainer.innerHTML = "";

  recipesArray.forEach(recipe => {
    const card = document.createElement("div");
    card.classList.add("recipe-card");

    card.innerHTML = `
      <h3>${recipe.title}</h3>
      <p>Difficulty: ${recipe.difficulty}</p>
      <p>Time: ${recipe.time} mins</p>
    `;

    recipeContainer.appendChild(card);
  });
}

// ---------- PURE FILTER FUNCTIONS ----------
const filterByDifficulty = (recipes, difficulty) =>
  recipes.filter(recipe => recipe.difficulty === difficulty);

const filterByTime = (recipes, maxTime) =>
  recipes.filter(recipe => recipe.time <= maxTime);

const applyFilter = (recipes, filterType) => {
  switch (filterType) {
    case "easy":
    case "medium":
    case "hard":
      return filterByDifficulty(recipes, filterType);

    case "quick":
      return filterByTime(recipes, 30);

    default:
      return recipes;
  }
};

// ---------- PURE SORT FUNCTIONS ----------
const sortByName = (recipes) =>
  [...recipes].sort((a, b) => a.title.localeCompare(b.title));

const sortByTime = (recipes) =>
  [...recipes].sort((a, b) => a.time - b.time);

const applySort = (recipes, sortType) => {
  switch (sortType) {
    case "name":
      return sortByName(recipes);

    case "time":
      return sortByTime(recipes);

    default:
      return recipes;
  }
};

// ---------- Update Display ----------
const updateDisplay = () => {
  let recipesToDisplay = recipes;

  recipesToDisplay = applyFilter(recipesToDisplay, currentFilter);
  recipesToDisplay = applySort(recipesToDisplay, currentSort);

  renderRecipes(recipesToDisplay);

  console.log(
    `Displaying ${recipesToDisplay.length} recipes (Filter: ${currentFilter}, Sort: ${currentSort})`
  );
};

// ---------- Active Button UI ----------
const updateActiveButtons = () => {

  filterButtons.forEach(btn => {
    btn.classList.remove("active");
    if (btn.dataset.filter === currentFilter) {
      btn.classList.add("active");
    }
  });

  sortButtons.forEach(btn => {
    btn.classList.remove("active");
    if (btn.dataset.sort === currentSort) {
      btn.classList.add("active");
    }
  });

};

// ---------- Events ----------
const handleFilterClick = (event) => {
  currentFilter = event.target.dataset.filter;
  updateActiveButtons();
  updateDisplay();
};

const handleSortClick = (event) => {
  currentSort = event.target.dataset.sort;
  updateActiveButtons();
  updateDisplay();
};

// ---------- Event Listeners ----------
const setupEventListeners = () => {
  filterButtons.forEach(btn =>
    btn.addEventListener("click", handleFilterClick)
  );

  sortButtons.forEach(btn =>
    btn.addEventListener("click", handleSortClick)
  );
};

// ---------- Initialize ----------
setupEventListeners();
updateDisplay();
