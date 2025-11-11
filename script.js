async function fetchDishes() {
  const container = document.getElementById("dish-card");
  container.innerHTML = `<p class="loading">Loading<span class="dots"></span></p>`;
  try {
    const randomMeals = [];
    for (let i = 0; i < 16; i++) {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/random.php`
      );
      const data = await response.json();
      randomMeals.push(data.meals[0]);
    }

    const meals = randomMeals.map((meals) => ({
      text: meals.strMeal,
      image: meals.strMealThumb,
      link: `https://www.themealdb.com/meal/${meals.idMeal}`,
    }));
    generateCards("dish-card", meals);
  } catch (error) {
    console.error("Error fetching dishes:", error);
  }
}

function generateCards(containerId, items) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  items.forEach((item) => {
    const cardHTML = `
      <div class="card">
        <a href="${item.link}" target="_blank">
          <img class="card-img-top" src="${item.image}" alt="${item.text}" />

        </a>
        <div class="card-body">
          <p class="card-text">${item.text}</p>
        </div>
      </div>
    `;
    container.insertAdjacentHTML("beforeend", cardHTML);
  });
}

document.getElementById("search-button").addEventListener("click", async () => {
  const query = document.getElementById("search-input").value.trim();
  if (!query) return;

  const container = document.getElementById("dish-card");
  container.innerHTML = `<p class="loading">Loading<span class="dots"></span></p>`;

  const response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
  );
  const data = await response.json();

  if (data.meals) {
    const meals = data.meals.map((meal) => ({
      text: meal.strMeal,
      image: meal.strMealThumb,
      link: `https://www.themealdb.com/meal/${meal.idMeal}`,
    }));
    generateCards("dish-card", meals);
  } else {
    document.getElementById("dish-card").innerHTML = "<p>No results found.</p>";
  }
});

const toggleButton = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");

toggleButton.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");

searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    searchButton.click();
  }
});

window.addEventListener("DOMContentLoaded", fetchDishes);
