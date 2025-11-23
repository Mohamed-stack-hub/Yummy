// !Variabels
let menuBtn = document.getElementById("menuBtn");
let sideMenu = document.getElementById("sideMenu");
let closeBtn = document.getElementById("closeBtn");
let mealBox = document.getElementById("mealBox");
let box = document.querySelectorAll(".box");
let mealMarkup = document.getElementById("mealMarkup");
let nameSearch = document.getElementById("nameSearch");
let searchLetters = document.getElementById("searchLetters");
let mealMarkupSearch = document.getElementById("mealMarkupSearch");
let categoriesMarkup = document.getElementById("categoriesMarkup");

fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=")
  .then((response) => response.json())
  .then((data) => {
    let meals = data.meals.slice(0, 20);

    let html = "";
    meals.forEach((meal) => {
      html += `
        <div class="col-md-3">
          <div class="box">
            <img class="rounded" src="${meal.strMealThumb}" alt="${meal.strMeal}" />
            <p class="text p-0 m-0">${meal.strMeal}</p>
          </div>
        </div>
      `;
    });
    mealMarkup.innerHTML = html;
  })
  .catch((error) => {
    mealMarkup.innerHTML = "<div>Error in fetch the Pics</div>";
  });

// !Functions
// SideBar Event...⬇️⬇️⬇️⬇️⬇️⬇️⬇️⬇️⬇️⬇️⬇️⬇️⬇️⬇️
menuBtn.addEventListener("click", function () {
  sideMenu.classList.add("active");
  sideMenu.classList.remove("hidden");
});
closeBtn.addEventListener("click", function () {
  sideMenu.classList.remove("active");
  sideMenu.classList.add("hidden");
});
// Main Contianer
box.forEach(function (box) {
  box.addEventListener("click", function () {
    window.location.href = "mealPage.html";
  });
});
// Search Inputs

// Searching by name
nameSearch.addEventListener("input", function () {
  let searchValue = nameSearch.value.trim();
  if (searchValue.length === 0) {
    mealMarkup.innerHTML = ""; // امسح النتائج لو المكان فاضي
    return;
  }
  fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchValue}`)
    .then((response) => response.json())
    .then((data) => {
      displayMeals(data.meals);
    });
});
// Searching by letters
searchLetters.addEventListener("input", function () {
  let letter = searchLetters.value.trim();
  if (letter.length === 0) {
    mealMarkupSearch.innerHTML = "";
    return;
  }
  fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`)
    .then((response) => response.json())
    .then((data) => {
      displayMeals(data.meals);
    });
});
function displayMeals(meals) {
  if (!meals) {
    mealMarkupSearch.innerHTML = "<div>There is no result</div>";
    return;
  }
  let html = "";
  meals.forEach((meal) => {
    html += `
      <div class="col-md-3">
          <div class="box">
            <img class="rounded" src="${meal.strMealThumb}" alt="${meal.strMeal}" />
            <p class="text p-0 m-0 text-white">${meal.strMeal}</p>
          </div>
        </div>
    `;
  });
  mealMarkupSearch.innerHTML = html;
}

// Area
let areaMarkup = document.getElementById("areaMarkup");

fetch("https://www.themealdb.com/api/json/v1/1/list.php?a=list")
  .then((response) => response.json())
  .then((data) => {
    let html = "";
    data.meals.forEach((area) => {
      html += `
        <div class="col-md-3 text-center mb-4 area-box" style="cursor:pointer;">
          <i class="fa-solid fa-house-laptop fa-4x text-white"></i>
          <p class="text-white mb-0">${area.strArea}</p>
        </div>
      `;
    });
    areaMarkup.innerHTML = html;

    // هنا أضف حدث الضغط على البلد
    document.querySelectorAll(".area-box").forEach((areaDiv) => {
      areaDiv.addEventListener("click", function () {
        let areaName = areaDiv.querySelector("p").textContent.trim();
        showMealsForArea(areaName);
      });
    });
  })
  .catch((error) => {
    areaMarkup.innerHTML =
      "<div class='col-12 text-danger'>حدث خطأ في تحميل البلاد!</div>";
  });

// دالة عرض وجبات البلد
function showMealsForArea(areaName) {
  fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${areaName}`)
    .then((response) => response.json())
    .then((data) => {
      let mealsHtml = "";
      data.meals.forEach((meal) => {
        mealsHtml += `
          <div class="col-md-3 text-center mb-4">
            <img src="${meal.strMealThumb}" class="w-100 rounded mb-2" alt="${meal.strMeal}">
            <p class="text-white mb-0">${meal.strMeal}</p>
          </div>
        `;
      });
      areaMarkup.innerHTML = mealsHtml;

      areaMarkup.innerHTML = `
        <div class="col-12 mb-3">
          <button id="backBtn" class="cnt-button">Back to country </button>
        </div>
        ${mealsHtml}
      `;
      document.getElementById("backBtn").onclick = reloadAreas;
    });
}

function reloadAreas() {
  location.reload();
}

// Category Page Function

// Fetch all Meal category from MealDB API

fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
  .then((response) => response.json())
  .then((data) => {
    let html = "";
    data.categories.forEach((cat) => {
      html += `
        <div class="col-md-3 mb-4">
          <div class="cat-box rounded text-center p-0" >
            <img src="${cat.strCategoryThumb}" alt="${cat.strCategory}" class="w-100 rounded">
            <div class="meal-layer p-2">
              <h3>${cat.strCategory}</h3>
              <p class="fs-12">${cat.strCategoryDescription}</p>
            </div>
          </div>
        </div>
      `;
    });
    categoriesMarkup.innerHTML = html;

    document.querySelectorAll(".cat-box").forEach((catDiv) => {
      catDiv.addEventListener("click", function () {
        let catName = catDiv.querySelector("h3").textContent.trim();
        showMealsForCategory(catName);
      });
    });
  });

function showMealsForCategory(catName) {
  fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${catName}`)
    .then((response) => response.json())
    .then((data) => {
      let mealsHtml = "";
      data.meals.forEach((meal) => {
        mealsHtml += `
        
             <div class="col-md-3 mb-4">
          <div class="cat-box rounded text-center p-0" >
            <img src="${meal.strMealThumb}" alt="" class="w-100 rounded">
            <div class="meal-layer p-2 w-100">
              <h3 class="">${meal.strMeal}</h3>
            </div>
          </div>
        </div>
        `;
      });

      categoriesMarkup.innerHTML = `
        <div class="col-12 mb-3">
          <button id="backBtn" class="cat-button ">Back to priveus </button>
        </div>
        ${mealsHtml}
      `;
      document.getElementById("backBtn").onclick = () => location.reload();
    });
}
//ingredients
let ingredientsMarkup = document.getElementById("ingredientsMarkup");

fetch("https://www.themealdb.com/api/json/v1/1/list.php?i=list")
  .then((response) => response.json())
  .then((data) => {
    let html = "";
    data.meals.forEach((ingredient) => {
      html += `
        <div class="col-md-3 text-center mb-4 ing-box" style="cursor:pointer;">
             <i class="fa-solid fa-drumstick-bite fa-4x text-white"></i>
          <h3 class="text-white">${ingredient.strIngredient}</h3>
          <p class="fs-12 text-white">${
            ingredient.strDescription
              ? ingredient.strDescription.slice(0, 100)
              : ""
          }</p>
        </div>
      `;
    });
    ingredientsMarkup.innerHTML = html;
  });

// Meal data
function showMealsList(meals) {
  let html = '<div class="row">';
  meals.forEach((meal) => {
    html += `
      <div class="col-md-3 meal-box" style="cursor:pointer;">
        <img src="${meal.strMealThumb}" class="w-100 rounded mb-2" alt="${meal.strMeal}">
        <p class="text-white mb-0">${meal.strMeal}</p>
      </div>
    `;
  });
  html += "</div>";
  document.getElementById("mainContent").innerHTML = html;

  // Event to show all meal Info
  setTimeout(() => {
    document.querySelectorAll(".meal-box").forEach((box, i) => {
      box.onclick = function () {
        showMealDetails(meals[i].idMeal);
      };
    });
  }, 50);
}

// Meal Page
function getMealIdFromUrl() {
  let params = new URLSearchParams(window.location.search);
  return params.get("id");
}

let mealId = getMealIdFromUrl();

if (mealId) {
  fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`)
    .then((res) => res.json())
    .then((data) => {
      let meal = data.meals[0];
      let ingredientsHtml = "";
      for (let i = 1; i <= 20; i++) {
        let ing = meal[`strIngredient${i}`];
        let measure = meal[`strMeasure${i}`];
        if (ing && ing.trim() !== "") {
          ingredientsHtml += `<li class="alert alert-info m-2 p-1">${measure} ${ing}</li>`;
        }
      }
      let tagsHtml = "";
      if (meal.strTags) {
        meal.strTags.split(",").forEach((tag) => {
          tagsHtml += `<span class="badge bg-success m-1">${tag.trim()}</span>`;
        });
      }
      let sourceHtml = "";
      if (meal.strSource) {
        sourceHtml = `<a target="_blank" href="${meal.strSource}" class="btn btn-success m-1">Source</a>`;
      }
      if (meal.strYoutube) {
        sourceHtml += `<a target="_blank" href="${meal.strYoutube}" class="btn btn-danger m-1">YouTube</a>`;
      }

      document.getElementById("mealDetails").innerHTML = `
        <div class="col-md-4 mb-3">
          <img src="${meal.strMealThumb}" alt="${
        meal.strMeal
      }" class="w-100 rounded" />
        </div>
        <div class="col-md-8 mb-3">
          < class="text-white">Instructions</>
          <p class="text-white">${meal.strInstructions}</p>
          <span class="fw-bolder text-white">Area : </span><span class="text-white">${
            meal.strArea
          }</span></>
          <h3 class="text-white"><span class="fw-bolder">Category : </span>${
            meal.strCategory
          }</h3>
          <h3 class="text-white">Recipes :</h3>
          <ul class="list-unstyled d-flex flex-wrap">${ingredientsHtml}</ul>
          <h3 class="text-white">Tags :</h3>
          <div class="text-white">${tagsHtml || "No tags"}</div>
          <div class="mt-4">${sourceHtml}</div>
        </div>
      `;
    });
}

// Click on Meal From Search Page
function displayMeals(meals) {
  if (!meals) {
    mealMarkupSearch.innerHTML = "<div>There is no result</div>";
    return;
  }
  let html = "";
  meals.forEach((meal) => {
    html += `
      <div class="col-md-3">
          <div class="box" data-id="${meal.idMeal}" style="cursor:pointer;">
            <img class="rounded" src="${meal.strMealThumb}" alt="${meal.strMeal}" />
            <p class="text p-0 m-0">${meal.strMeal}</p>
          </div>
        </div>
    `;
  });
  mealMarkupSearch.innerHTML = html;
  //link the events on meal box
  document.querySelectorAll(".box").forEach(function (box) {
    box.addEventListener("click", function () {
      let mealId = box.getAttribute("data-id");
      window.location.href = "mealPage.html?id=" + mealId;
    });
  });
}
