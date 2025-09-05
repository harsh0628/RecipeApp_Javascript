const searchBox = document.querySelector('.searchBox');
const searchBtn = document.querySelector('.searchBtn');
const recipeContainer = document.querySelector('.recipe-container');
const recipeDetails = document.querySelector('.recipe-details');
const recipeCloseBtn = document.querySelector('.recipe-close-btn');
const featuredContainer = document.getElementById('featured-container');

//function to get recipes from the API
const fetchRecipes = async (query) => {
    recipeContainer.innerHTML = '<p>Loading...</p>'; // Show loading message

    try{
        const data = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
        const response = await data.json();

    recipeContainer.innerHTML = ''; // Clear previous results
    response.meals.forEach(meal => {
        // console.log(meal);
        const recipeDiv = document.createElement('div');
        recipeDiv.classList.add('recipe');
        recipeDiv.innerHTML = `
         <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
            <h3>${meal.strMeal}</h3>
            <p><span>${meal.strArea}</span></p>
            <p>Belongs to <span>${meal.strCategory}</span> Category</p>
             `;


             const button = document.createElement('button');
             button.textContent = 'View Recipe';
             button.onclick = () => openRecipePopup(meal);


             recipeDiv.appendChild(button);
        recipeContainer.appendChild(recipeDiv);
    });
    //console.log(response.meals[0]); // Add this line to see data in console
}
catch (error) {
    console.error('Error fetching recipes:', error);
    recipeContainer.innerHTML = '<h2>Error fetching recipes</h2>';
}}



// Fetch ingredients
const fetchIngredients = (meal) => {
    let ingredientsList = '';
    for(let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`];
        if(ingredient) {
           const measure = meal[`strMeasure${i}`];
           ingredientsList += `<li>${measure} ${ingredient}</li>`;
        }
        else{
            break;
        }
    }
    return ingredientsList;
}

// Show popup
const openRecipePopup = (meal) => {
    recipeDetails.innerHTML = `
        <button type="button" class="recipe-close-btn">&times;</button>
        <h2>${meal.strMeal}</h2>
        <h3>Ingredients:</h3>
        <ul>${fetchIngredients(meal)}</ul>
        <h3>Instructions:</h3>
        <p>${meal.strInstructions}</p>
    `;
    recipeDetails.style.display = 'block';

    // Add close event
    recipeDetails.querySelector('.recipe-close-btn').onclick = () => {
        recipeDetails.style.display = 'none';
    };
}

// Fetch and show 5 random recipes
const showFeaturedRecipes = async () => {
    featuredContainer.innerHTML = '<p>Loading featured recipes...</p>';
    let recipes = [];
    for (let i = 0; i < 5; i++) {
        const res = await fetch('https://www.themealdb.com/api/json/v1/1/random.php');
        const data = await res.json();
        if (data.meals && data.meals[0]) {
            recipes.push(data.meals[0]);
        }
    }
    featuredContainer.innerHTML = '';
    recipes.forEach(meal => {
        const div = document.createElement('div');
        div.className = 'featured-recipe-card';
        div.innerHTML = `
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}" />
            <h3>${meal.strMeal}</h3>
            <button class="view-featured-btn">View Recipe</button>
        `;
        div.querySelector('.view-featured-btn').onclick = () => openRecipePopup(meal);
        featuredContainer.appendChild(div);
    });
};

// Call on page load
showFeaturedRecipes();

// Listen for form submit
searchBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const searchInput = searchBox.value.trim();
    if(!searchInput){
        recipeContainer.innerHTML = '<h2>Please enter a search term</h2>';
        return; // Stop further execution
    }

    fetchRecipes(searchInput);
})