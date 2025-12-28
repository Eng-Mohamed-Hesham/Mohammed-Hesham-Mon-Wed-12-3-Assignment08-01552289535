var meals = [
  {
    name: "Shrimp Scampi",
    description: "Garlicky shrimp in white wine butter sauce",
    tags: ["Easy", "Seafood"],
    rating: 4.8,
    reviews: 358,
    prepTime: "10 min",
    cookTime: "15 min",
    servings: "2 people",
    ingredients: [
      "400g large shrimp, peeled",
      "300g linguine pasta",
      "6 cloves garlic, minced",
      "1/2 cup white wine",
      "4 tablespoons butter",
      "2 tablespoons olive oil",
      "Fresh parsley, chopped",
      "Lemon juice and zest",
      "Red pepper flakes",
    ],
    instructions: [
      "Cook linguine according to package directions. Reserve 1 cup pasta water.",
      "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
      "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
      "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
      "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
    ],
    nutrition: {
      calories: "520 kcal",
      protein: "36g",
      carbs: "54g",
      fat: "18g",
      fiber: "3g",
      sodium: "620mg",
    },
    tips: [
      "Don't overcook shrimp - they cook very quickly",
      "Use good quality white wine for best flavor",
      "Toss pasta in sauce for maximum flavor absorption",
      "Add extra lemon for bright, fresh taste",
    ],
  },
  {
    name: "Chicken Alfredo",
    description: "Creamy parmesan pasta with tender chicken",
    tags: ["Medium", "Italian"],
    rating: 4.7,
    reviews: 425,
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "4 people",
    ingredients: [
      "500g chicken breast",
      "400g fettuccine pasta",
      "1 cup heavy cream",
      "1/2 cup parmesan cheese, grated",
      "4 tablespoons butter",
      "3 cloves garlic, minced",
      "Salt and black pepper",
      "Fresh parsley for garnish",
    ],
    instructions: [
      "Slice chicken breasts and season with salt and pepper.",
      "Heat butter in a pan and cook chicken until fully cooked, then remove.",
      "In the same pan, add garlic and cook for 1 minute.",
      "Add cream and cheese, simmer until thickened.",
      "Cook pasta, then add to sauce with chicken and toss well.",
    ],
    nutrition: {
      calories: "680 kcal",
      protein: "45g",
      carbs: "52g",
      fat: "32g",
      fiber: "2g",
      sodium: "580mg",
    },
    tips: [
      "Use freshly grated parmesan for best results",
      "Don't boil the sauce too hard or cream will separate",
      "Add pasta water to thin sauce if needed",
      "Season generously for maximum flavor",
    ],
  },
  {
    name: "Beef Tacos",
    description: "Seasoned ground beef in crispy tortillas",
    tags: ["Easy", "Mexican"],
    rating: 4.9,
    reviews: 512,
    prepTime: "10 min",
    cookTime: "15 min",
    servings: "4 people",
    ingredients: [
      "500g ground beef",
      "8 taco shells",
      "Shredded lettuce",
      "Diced tomatoes",
      "Shredded cheddar cheese",
      "Sour cream",
      "Diced onions",
      "Taco seasoning mix",
      "Salt and pepper",
    ],
    instructions: [
      "Heat a pan and cook ground beef until browned.",
      "Add taco seasoning, salt and pepper, cook for 5 more minutes.",
      "Warm taco shells in oven or microwave.",
      "Fill shells with beef.",
      "Top with lettuce, tomatoes, cheese, onions and sour cream.",
    ],
    nutrition: {
      calories: "450 kcal",
      protein: "32g",
      carbs: "35g",
      fat: "22g",
      fiber: "4g",
      sodium: "720mg",
    },
    tips: [
      "Drain excess fat from beef after cooking",
      "Warm tortillas just before serving",
      "Add hot sauce for extra kick",
      "Customize toppings to your preference",
    ],
  },
  {
    name: "Margherita Pizza",
    description: "Classic Italian pizza with fresh mozzarella",
    tags: ["Medium", "Italian"],
    rating: 4.8,
    reviews: 389,
    prepTime: "90 min",
    cookTime: "12 min",
    servings: "2 people",
    ingredients: [
      "300g pizza dough",
      "1 cup tomato sauce",
      "200g fresh mozzarella",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "Salt",
      "1 teaspoon sugar",
      "Garlic powder",
    ],
    instructions: [
      "Let dough rise for 1 hour at room temperature.",
      "Roll out dough into a circle.",
      "Spread tomato sauce evenly.",
      "Add torn mozzarella pieces.",
      "Bake at 250C for 10-12 minutes until cheese melts.",
      "Top with fresh basil leaves after baking.",
    ],
    nutrition: {
      calories: "580 kcal",
      protein: "24g",
      carbs: "72g",
      fat: "20g",
      fiber: "3g",
      sodium: "890mg",
    },
    tips: [
      "Make sure oven is very hot before baking",
      "Use fresh mozzarella, not pre-shredded",
      "Don't overload with sauce or it will be soggy",
      "Add basil after baking for best flavor",
    ],
  },
  {
    name: "Greek Salad",
    description: "Fresh Mediterranean salad with feta cheese",
    tags: ["Easy", "Healthy"],
    rating: 4.6,
    reviews: 298,
    prepTime: "15 min",
    cookTime: "0 min",
    servings: "4 people",
    ingredients: [
      "4 large tomatoes, diced",
      "1 large cucumber, diced",
      "1 red onion, sliced",
      "1 green bell pepper, diced",
      "Kalamata olives",
      "200g feta cheese, cubed",
      "Extra virgin olive oil",
      "Lemon juice",
      "Dried oregano",
      "Salt and pepper",
    ],
    instructions: [
      "Dice tomatoes, cucumber, onion and bell pepper into medium pieces.",
      "Place all vegetables in a large bowl.",
      "Add olives and feta cheese cubes.",
      "In a small bowl, mix olive oil, lemon juice, oregano, salt and pepper.",
      "Pour dressing over salad and toss gently.",
    ],
    nutrition: {
      calories: "280 kcal",
      protein: "12g",
      carbs: "18g",
      fat: "20g",
      fiber: "4g",
      sodium: "640mg",
    },
    tips: [
      "Use ripe, fresh tomatoes for best flavor",
      "Don't salt until just before serving",
      "Can add romaine lettuce if desired",
      "Best served immediately after dressing",
    ],
  },
  {
    name: "Salmon Teriyaki",
    description: "Glazed salmon with sweet teriyaki sauce",
    tags: ["Easy", "Asian"],
    rating: 4.9,
    reviews: 467,
    prepTime: "10 min",
    cookTime: "15 min",
    servings: "2 people",
    ingredients: [
      "2 salmon fillets",
      "1/4 cup soy sauce",
      "2 tablespoons honey",
      "1 tablespoon rice vinegar",
      "1 teaspoon fresh ginger, grated",
      "2 cloves garlic, minced",
      "Sesame seeds for garnish",
      "Sliced green onions",
    ],
    instructions: [
      "Mix soy sauce, honey, vinegar, ginger and garlic in a bowl.",
      "Place salmon in marinade for 10 minutes.",
      "Heat a pan over medium heat.",
      "Cook salmon for 4-5 minutes per side.",
      "Pour remaining sauce over salmon and garnish with sesame seeds and green onions.",
    ],
    nutrition: {
      calories: "420 kcal",
      protein: "38g",
      carbs: "24g",
      fat: "18g",
      fiber: "1g",
      sodium: "980mg",
    },
    tips: [
      "Don't overcook salmon or it will dry out",
      "Serve with white rice and steamed vegetables",
      "Can grill instead of pan-frying",
      "Save marinade to use as sauce",
    ],
  },
];

function switchTab(event, tabName) {
  var tabs = document.querySelectorAll(".tab");
  var contents = document.querySelectorAll(".tab-content");

  tabs.forEach(function (tab) {
    tab.classList.remove("active");
  });

  contents.forEach(function (content) {
    content.classList.remove("active");
  });

  event.target.classList.add("active");
  document.getElementById(tabName).classList.add("active");
}

function getRandomMeal() {
  var randomIndex = Math.floor(Math.random() * meals.length);
  var meal = meals[randomIndex];

  document.querySelector(".meal-title").textContent = meal.name;
  document.querySelector(".meal-description").textContent = meal.description;

  document.querySelector(".rating-badge span:nth-child(2)").textContent =
    meal.rating;
  document.querySelector(".rating-badge span:nth-child(3)").textContent =
    "(" + meal.reviews + " reviews)";

  document.querySelector(".stat-item:nth-child(1) .stat-value").textContent =
    meal.prepTime;
  document.querySelector(".stat-item:nth-child(2) .stat-value").textContent =
    meal.cookTime;
  document.querySelector(".stat-item:nth-child(3) .stat-value").textContent =
    meal.servings;

  var tagsContainer = document.querySelector(".tags");
  tagsContainer.innerHTML = "";
  for (var i = 0; i < meal.tags.length; i++) {
    var tag = document.createElement("span");
    tag.className = "tag tag-" + meal.tags[i].toLowerCase();
    tag.textContent = meal.tags[i];
    tagsContainer.appendChild(tag);
  }

  var ingredientsList = document.querySelector(".ingredients-list");
  ingredientsList.innerHTML = "";
  for (var i = 0; i < meal.ingredients.length; i++) {
    var li = document.createElement("li");
    li.textContent = meal.ingredients[i];
    ingredientsList.appendChild(li);
  }

  var instructionsList = document.querySelector(".instructions-list");
  instructionsList.innerHTML = "";
  for (var i = 0; i < meal.instructions.length; i++) {
    var li = document.createElement("li");
    li.textContent = meal.instructions[i];
    instructionsList.appendChild(li);
  }

  var nutritionItems = document.querySelectorAll(
    ".nutrition-item .nutrition-value"
  );
  nutritionItems[0].textContent = meal.nutrition.calories;
  nutritionItems[1].textContent = meal.nutrition.protein;
  nutritionItems[2].textContent = meal.nutrition.carbs;
  nutritionItems[3].textContent = meal.nutrition.fat;
  nutritionItems[4].textContent = meal.nutrition.fiber;
  nutritionItems[5].textContent = meal.nutrition.sodium;

  var tipsList = document.querySelector(".tips-list");
  tipsList.innerHTML = "";
  for (var i = 0; i < meal.tips.length; i++) {
    var li = document.createElement("li");
    li.textContent = meal.tips[i];
    tipsList.appendChild(li);
  }

  var tabs = document.querySelectorAll(".tab");
  var contents = document.querySelectorAll(".tab-content");
  tabs.forEach(function (tab) {
    tab.classList.remove("active");
  });
  contents.forEach(function (content) {
    content.classList.remove("active");
  });
  tabs[0].classList.add("active");
  contents[0].classList.add("active");
}
