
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

let count = 0;
const handleAddToGroup = (drinkName) => {
    if (count < 7) {

        const groupList = document.getElementById("group-list");
        const li = document.createElement("li");
        li.innerText = `${drinkName}`;
        groupList.appendChild(li);
        count++;
        document.getElementById("total-cart").innerText = count;
    }
    else {
        alert("You can only add up to 7 drinks to the group.");
    }
};

const showDetails = (drinkId) => {
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${drinkId}`)
        .then(res => res.json())
        .then(data => {
            const drink = data.drinks[0];
            document.getElementById("modal-title").innerText =
                drink.strDrink;

            document.getElementById("modal-body").innerHTML = `
                <img src="${drink.strDrinkThumb}" class="img-fluid rounded mb-3"
                    style="max-height: 250px">

                <p>Category: ${drink.strCategory}</p>
                <p>Alcoholic: ${drink.strAlcoholic}</p>
                <p>Glass: ${drink.strGlass}</p>
                <p>Instructions: ${drink.strInstructions}</p>
            `;

const modalElement = document.getElementById("drinkModal");

const modal = new bootstrap.Modal(modalElement);

modal.show();
        })
};