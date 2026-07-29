const pageHeader = document.querySelector("header");
const pageSection = document.querySelector("section");

async function loadIceCreamData() {
    let jsonUrl = "js/i-scream.json";
    let jsonRequest = new Request(jsonUrl);
    let jsonResponse = await fetch(jsonRequest);
    let shopData = await jsonResponse.json();

    console.log(shopData);

    buildHeader(shopData);
    buildFlavorCards(shopData);
}

loadIceCreamData();

function buildHeader(shopData) {
    let heading = document.createElement("h1");
    let info = document.createElement("p");

    heading.textContent = shopData.companyName;
    info.textContent = `Head Office: ${shopData.headOffice}, est. ${shopData.established}, status: ${shopData.active ? "Active" : "Inactive"}`;

    pageHeader.appendChild(heading);
    pageHeader.appendChild(info);
}

function buildFlavorCards(shopData) {
    let flavorList = shopData.topFlavors;

    for (let i = 0; i < flavorList.length; i++) {
        let flavor = flavorList[i];

        let card = document.createElement("article");
        let title = document.createElement("h2");
        let flavorImage = document.createElement("img");
        let typeText = document.createElement("p");
        let calorieText = document.createElement("p");
        let ratingText = document.createElement("p");
        let ingredientList = document.createElement("ul");

        title.textContent = flavor.name;
        typeText.textContent = "Type: " + flavor.type;
        calorieText.textContent = "Calories: " + flavor.calories;
        ratingText.textContent = "Rating: " + flavor.rating + " / 5";
        flavorImage.setAttribute("src", flavor.image);

        let ingredients = flavor.ingredients;
        for (let j = 0; j < ingredients.length; j++) {
            let ingredientItem = document.createElement("li");
            ingredientItem.textContent = ingredients[j];
            ingredientList.appendChild(ingredientItem);
        }

        card.appendChild(title);
        card.appendChild(typeText);
        card.appendChild(calorieText);
        card.appendChild(ratingText);
        card.appendChild(ingredientList);
        card.appendChild(flavorImage);

        pageSection.appendChild(card);
    }
}
