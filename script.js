const mealContainer = document.getElementById("meal-container");
const popup = document.getElementById("popup");
const closeBtn = document.getElementById("close");
const mealName = document.getElementById("meal-name");
const ingredientList = document.getElementById("ingredient-list");
const filterBtns = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("searchInput");
const loader = document.getElementById("loader");

let allMeals = [];
let currentFilter = "all";


const customDesserts = [
  {
    name: "Chocolate Cake",
    image: "coco.jpeg",
    ingredients: ["Flour", "Cocoa", "Sugar", "Eggs"],
    customType: "Dessert"
  },
  {
    name: "Gulab Jamun",
    image: "gulo.jpeg ",
    ingredients: ["Milk Powder", "Sugar Syrup", "Ghee"],
    customType: "Dessert"
  },
  {
    name: "Kheer",
    image: "kheer.jpg",
    ingredients: ["Milk", "Rice", "Sugar"],
    customType: "Dessert"
  }
];


allMeals = [...customDesserts];
showMeals(allMeals);

fetch("https://dummyjson.com/recipes")
  .then(res => res.json())
  .then(data => {

    const apiMeals = data.recipes.slice(0, 16).map(recipe => {
      const name = recipe.name.toLowerCase();
      recipe.customType = name.includes("chicken")
        ? "Chicken"
        : "Vegetarian";
      return recipe;
    });

    allMeals = [...apiMeals, ...customDesserts];
    applyFilterAndSearch();

   
    loader.style.display = "none";
  })
  .catch(() => {
    loader.style.display = "none";
  });

function showMeals(meals) {
  mealContainer.innerHTML = "";
  meals.forEach(recipe => {
    const div = document.createElement("div");
    div.className = "meal";
    div.innerHTML = `
      <img src="${recipe.image}" loading="lazy">
      <h3>${recipe.name}</h3>
    `;
    div.onclick = () => showIngredients(recipe);
    mealContainer.appendChild(div);
  });
}


function applyFilterAndSearch() {
  const text = searchInput.value.toLowerCase();
  let filtered = allMeals;

  if (currentFilter !== "all") {
    filtered = filtered.filter(m => m.customType === currentFilter);
  }

  if (text) {
    filtered = filtered.filter(m =>
      m.name.toLowerCase().includes(text)
    );
  }

  showMeals(filtered);
}

filterBtns.forEach(btn => {
  btn.onclick = () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");
    currentFilter = btn.dataset.type;
    applyFilterAndSearch();
  };
});

searchInput.oninput = applyFilterAndSearch;

closeBtn.onclick = () => popup.style.display = "none";

function showIngredients(recipe) {
  mealName.innerText = recipe.name;
  ingredientList.innerHTML = "";
  recipe.ingredients.forEach(i => {
    const li = document.createElement("li");
    li.innerText = i;
    ingredientList.appendChild(li);
  });
  popup.style.display = "block";
}
