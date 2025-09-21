const searchBox = document.getElementById("search");
const resultsDiv = document.getElementById("results");
const featuredDiv = document.getElementById("featured");
const btn = document.getElementById("btn");

// Fetch and show featured meals
async function loadFeatured() {
  const res = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?f=a");
  const data = await res.json();
  featuredDiv.innerHTML = "";
  data.meals.forEach(meal => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <a href="details.html?id=${meal.idMeal}">
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
        <h3>${meal.strMeal}</h3>
      </a>
    `;
    featuredDiv.appendChild(card);
  });
}

// Search recipes
async function searchMeals(query) {
  const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
  const data = await res.json();
  resultsDiv.innerHTML = "";
  if (!data.meals) {
    resultsDiv.innerHTML = "<p>No results found.</p>";
    return;
  }
  const container = document.createElement("div");
  container.classList.add("cards-container");

  data.meals.forEach(meal => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <a href="details.html?id=${meal.idMeal}">
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
        <h3>${meal.strMeal}</h3>
      </a>
    `;
    container.appendChild(card);
  });

  resultsDiv.appendChild(container);
}

// Search button
btn.addEventListener("click", () => {
  const query = searchBox.value.trim();
  if (query) searchMeals(query);
});

// Load featured meals on home
loadFeatured();
