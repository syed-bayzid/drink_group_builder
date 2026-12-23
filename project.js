
const loadDrinks = async (name = "a") => {
    try {
        const res = await fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?f=${name}`);
        const data = await res.json();
        displayDrinks(data.drinks);
    } catch (error) {
        console.log("Error:", error);
    }
};

const displayDrinks = (drinks) => {
    document.getElementById("drink-container").innerHTML = "";

    drinks.forEach((drink) => {
        const col = document.createElement("div");
        col.className = "col-12 col-md-6 col-xl-4";
        col.innerHTML = `
            <div class="card h-100">
                <img src="${drink.strDrinkThumb}" class="card-img-top" alt="${drink.strDrink}">
                <div class="card-body">
                    <p class="card-text fw-bold">Name: ${drink.strDrink}</p>
                    <p class="card-text">Category: ${drink.strCategory}</p>
                    <p class="card-text">Instructions: ${drink.strInstructions.slice(0, 15)}...</p>
                    <div class="d-flex justify-content-between">
                        <button class="btn btn-outline-success btn-sm" onclick="handleAddToGroup('${drink.strDrink}/')">Add to Group</button>
                        <button id="detailsBtn" onclick="showDetails('${drink.idDrink}')" class="btn btn-outline-success btn-sm">Details</button>
                    </div>
                </div>
            </div>
        `;
        document.getElementById("drink-container").appendChild(col);
    });
};

loadDrinks("b");

const handleAddToGroup = (drinkName) => {

    const groupList = document.getElementById("group-list");
    const li = document.createElement("li");
    li.innerText = `${drinkName}`;
    groupList.appendChild(li);
};


const showDetails = (drinkId) => {
    alert(`Showing details for drink: ${drinkId}`);
};