const input = document.querySelector("#input");
const searchBtn = document.querySelector("#search");
let emptyState = document.querySelector(".empty-state");
let recipeBox = document.querySelector(".recipe-box");
let ytBtn = document.querySelector("#yt");

console.log(searchBtn);


searchBtn.addEventListener("click",async (e)=>{
        e.preventDefault();
            
        try{
          

        const dish = input.value.trim().toLowerCase();
        input.value = "";

        const response = await fetch(
          `https://www.themealdb.com/api/json/v1/1/search.php?s=${dish}`,
        );

        if(!response.ok){
            throw new Error("No Recipe Found...");
            emptyState.style.display = "block";
            recipeBox.style.display = "none";
        }

        const result = await response.json();

        // Image
     recipeBox.style.display = "block";
     ytBtn.style.display = "block";
     emptyState.style.display = "none";



        const image = await result.meals[0].strMealThumb;

        document.querySelector("#recipe-img").src = image;

        // dish name

        const dishName = result.meals[0].strMeal;

        document.getElementById("recipe-name-txt").textContent = dishName;

        // main course name

        const mainCourse = result.meals[0].strCategory;
        document.querySelector(".c-1").textContent = mainCourse;

        const country = result.meals[0].strCountry;

        document.querySelector(".c-2").textContent = country;

        //ingridents

        const ingredients = [];
        const meal = result.meals[0];

        for (let i = 1; i <= 20; i++) {
          const ingredient = meal[`strIngredient${i}`];

          if (ingredient && ingredient.trim() !== "") {
            ingredients.push(ingredient);
          }
        }

        const col1 = [];
        const col2 = [];
        const col3 = [];

        ingredients.forEach((item, index) => {
          if (index % 3 == 0) {
            col1.push(item);
          } else if (index % 3 == 1) {
            col2.push(item);
          } else {
            col3.push(item);
          }
        });

        const list = document.querySelector(".ingridents-list");

        ingredients.forEach((item) => {
          list.innerHTML += `<li>${item}</li>`;
        });

        //yt

        const yt = result.meals[0].strYoutube;

        document.querySelector("#a").href = yt;

        }catch(error){
            alert("No Recipe Found...")
            console.log(error);

            emptyState.style.display = "block";
            recipeBox.style.display = "none";
            ytBtn.style.display = "none";
        }
        
   
});