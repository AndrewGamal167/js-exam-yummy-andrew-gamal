const sidebar = document.querySelector(".sidebar");
const toggleBtn = document.querySelector(".menu-toggle");
const mainMenu = document.getElementById("mainMenu");
const defaultMealsContainer = document.getElementById("defaultMeals");
const categoriesBox = document.getElementById("categoriesBox");
const ingredientsBox = document.getElementById("ingredientsBox");
const ingredientMeals = document.getElementById("ingredientMeals");
const nameIn = document.getElementById("name");
const phoneIn = document.getElementById("phone");
const emailIn = document.getElementById("email");
const ageIn = document.getElementById("age");
const passIn = document.getElementById("password");
const repassIn = document.getElementById("repassword");
const submitBtn = document.getElementById("submitBtn");

toggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("expanded");

    if (sidebar.classList.contains("expanded")) {

        mainMenu.style.display = "block";
        setTimeout(() => {
            mainMenu.style.opacity = "1";
        }, 50);
    } else {

        mainMenu.style.opacity = "0";
        setTimeout(() => {
            mainMenu.style.display = "none";
        }, 300);
    }
});

async function fetchDefaultMeals() {
    const letters = ['a', 'b', 'c'];
    let mealsArray = [];

    for (let letter of letters) {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`);
        const data = await res.json();
        if (data.meals) {
            mealsArray.push(...data.meals);
        }
    }

    mealsArray = mealsArray.sort(() => 0.5 - Math.random()).slice(0, 16);

    if (!defaultMealsContainer) return;

    defaultMealsContainer.innerHTML = mealsArray.map(meal => `
    <div class="col-md-3 col-sm-6">
        <div class="meal-card">
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}">

            <div class="meal-overlay">
                <h6>${meal.strMeal}</h6>
                <p>${meal.strInstructions.slice(0, 120)}...</p>
            </div>
        </div>
    </div>
`).join('');

}

if (defaultMealsContainer) {
    fetchDefaultMeals();

}

if (defaultMealsContainer) {
    fetchDefaultMeals();
}

const searchName = document.getElementById("searchName");
const searchLetter = document.getElementById("searchLetter");
const resultsBox = document.getElementById("results");

if (searchName) {
    searchName.addEventListener("keyup", async () => {
        let meal = searchName.value.trim();
        if (!meal) {
            resultsBox.innerHTML = "";
            return;
        }

        let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${meal}`);
        let data = await res.json();

        displayMeals(data.meals);
    });
}


if (searchLetter) {
    searchLetter.addEventListener("keyup", async () => {
        let letter = searchLetter.value.trim();

        if (!letter || letter.length !== 1) return;

        let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`);
        let data = await res.json();

        displayMeals(data.meals);
    });
}


function displayMeals(meals) {
    if (!resultsBox) return;

    if (!meals) {
        resultsBox.innerHTML = `<p class="text-danger">No meals found.</p>`;
        return;
    }

    resultsBox.innerHTML = meals
        .map(meal => `
        <div class="meal-card mb-3">
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}">

            <div class="meal-overlay">
                <h6>${meal.strMeal}</h6>
                <p>${meal.strInstructions.slice(0, 120)}...</p>
            </div>
        </div>
    `)
        .join("");

}
async function loadCategories() {
    if (!categoriesBox) return;

    let res = await fetch("https://www.themealdb.com/api/json/v1/1/categories.php");
    let data = await res.json();
    let categories = data.categories;

    categoriesBox.innerHTML = categories
        .map(cat => `
        <div class="col-md-4 col-sm-6">
            <div class="meal-card">
                <img src="${cat.strCategoryThumb}" alt="${cat.strCategory}">

                <div class="meal-overlay">
                    <h6>${cat.strCategory}</h6>
                    <p>${cat.strCategoryDescription.slice(0, 120)}...</p>
                </div>
            </div>
        </div>
    `)
        .join("");

}

loadCategories();

async function loadIngredients() {
    if (!ingredientsBox) return;

    let res = await fetch("https://www.themealdb.com/api/json/v1/1/list.php?i=list");
    let data = await res.json();
    let ingredients = data.meals.slice(0, 20);

    ingredientsBox.innerHTML = ingredients
        .map(ing => `
            <div class="col-md-4">
                <div class="ingredient-card p-3 text-center border rounded" 
                     style="background:#111; cursor:pointer;"
                     onclick="showIngredientMeals('${ing.strIngredient}')">

                    <img src="https://www.themealdb.com/images/ingredients/${ing.strIngredient}.png"
                         class="mb-3" style="width:90px;">

                    <h2 class="fs-4">${ing.strIngredient}</h2>

                    <p style="font-size:14px; opacity:0.7;">
                        ${(ing.strDescription || "No description available.").slice(0, 100)}...
                    </p>
                </div>
            </div>
        `)
        .join("");
}

async function showIngredientMeals(ingredient) {
    let res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
    );

    let data = await res.json();

    ingredientMeals.innerHTML = data.meals
        .map(meal => `
            <div class="col-md-3 col-sm-6">
                <div class="meal-card">
                    <img src="${meal.strMealThumb}" class="rounded" style="width:100%;.height:180px;object-fit:cover;">
                    <div class="meal-overlay">
                        <h6>${meal.strMeal}</h6>
                    </div>
                </div>
            </div>
        `)
        .join("");

    window.scrollTo({ top: ingredientsBox.offsetHeight, behavior: "smooth" });
}


loadIngredients();

function validateName() {
    return /^[A-Za-z ]{3,}$/.test(nameIn.value);
}

function validatePhone() {
    return /^(010|011|012|015)[0-9]{8}$/.test(phoneIn.value);
}

function validateEmail() {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailIn.value);
}

function validateAge() {
    return ageIn.value >= 16 && ageIn.value <= 60;
}

function validatePassword() {
    return /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/.test(passIn.value);
}

function validateRepassword() {
    return repassIn.value === passIn.value && repassIn.value !== "";
}

submitBtn?.addEventListener("click", () => {

    document.getElementById("nameError").classList.toggle("d-none", validateName());
    document.getElementById("phoneError").classList.toggle("d-none", validatePhone());
    document.getElementById("emailError").classList.toggle("d-none", validateEmail());
    document.getElementById("ageError").classList.toggle("d-none", validateAge());
    document.getElementById("passwordError").classList.toggle("d-none", validatePassword());
    document.getElementById("repasswordError").classList.toggle("d-none", validateRepassword());

    if (
        validateName() &&
        validatePhone() &&
        validateEmail() &&
        validateAge() &&
        validatePassword() &&
        validateRepassword()
    ) {
        alert("Form submitted successfully!");
    }
});
const areaList = document.getElementById("areaList");
const areaMeals = document.getElementById("areaMeals");

// Load all areas
async function loadAreas() {
    let res = await fetch("https://www.themealdb.com/api/json/v1/1/list.php?a=list");
    let data = await res.json();

    areaList.innerHTML = data.meals
        .map(a => `
                    <div class="col-md-3">
                        <div class="p-3 text-center border rounded area-card"
                             style="background:#111; cursor:pointer;"
                             onclick="showAreaMeals('${a.strArea}')">

                            <i class="fa-solid fa-house-laptop fa-4x"></i>

                            <h4>${a.strArea}</h4>
                        </div>
                    </div>
                `)
        .join("");
}

loadAreas();

// Load meals of selected area
async function showAreaMeals(area) {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
    let data = await res.json();

    areaMeals.innerHTML = data.meals
        .map(meal => `
                    <div class="col-md-3 col-sm-6">
                        <div class="meal-card">
                            <img src="${meal.strMealThumb}" class="rounded" style="width:100%;height:180px;object-fit:cover;">
                            <div class="meal-overlay">
                                <h6>${meal.strMeal}</h6>
                            </div>
                        </div>
                    </div>
                `)
        .join("");

    window.scrollTo({ top: areaList.offsetHeight, behavior: "smooth" });
}

