const API_BASE = "https://www.thecocktaildb.com/api/json/v1/1";
const MAX_GROUP_SIZE = 7;

const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const drinksContainer = document.getElementById("drinks-container");
const statusMessage = document.getElementById("status-message");
const groupList = document.getElementById("group-list");
const groupCountEl = document.getElementById("group-count");
const modalTitle = document.getElementById("drinkDetailsModalLabel");
const modalBody = document.getElementById("modal-body-content");
const clearCart = document.getElementById("clear-cart");

const detailsModal = new bootstrap.Modal(
  document.getElementById("drinkDetailsModal"),
);

let selectedGroup = [];

// Load drinks
window.addEventListener("DOMContentLoaded", () => {
  fetchDrinks("margarita");
});

// Search button
searchBtn.addEventListener("click", handleSearch);
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handleSearch();
  }
});

function handleSearch() {
  const query = searchInput.value.trim();
  if (!query) {
    statusMessage.innerHTML = `<div class="alert alert-warning mb-0">Please enter a drink name to search.</div>`;
    return;
  }
  fetchDrinks(query);
}

async function fetchDrinks(query) {
  statusMessage.innerHTML = `<div class="text-muted">Loading drinks...</div>`;
  drinksContainer.innerHTML = "";

  try {
    const response = await fetch(
      `${API_BASE}/search.php?s=${encodeURIComponent(query)}`,
    );
    const data = await response.json();

    if (!data.drinks) {
      statusMessage.innerHTML = `
        <div class="alert alert-danger text-center mb-0">
          Your searched drink "<strong>${query}</strong>" was not found.
        </div>
      `;
      return;
    }

    statusMessage.innerHTML = "";
    displayDrinks(data.drinks);
  } catch (error) {
    console.error("Error fetching drinks:", error);
    statusMessage.innerHTML = `
      <div class="alert alert-danger mb-0">
        Something went wrong while fetching data. Please try again.
      </div>
    `;
  }
}

// Drink cards
function displayDrinks(drinks) {
  drinksContainer.innerHTML = "";

  drinks.forEach((drink) => {
    const shortInstructions = drink.strInstructions
      ? drink.strInstructions.slice(0, 15) + "..."
      : "No instructions";

    const isAlreadyAdded = selectedGroup.some(
      (item) => item.idDrink === drink.idDrink,
    );

    const col = document.createElement("div");
    col.className = "col-md-6";

    col.innerHTML = `
      <div class="card h-100 shadow-sm drink-card">
        <img src="${drink.strDrinkThumb}" class="card-img-top" alt="${drink.strDrink}" />
        <div class="card-body d-flex flex-column">
          <h5 class="card-title fw-bold mb-1">${drink.strDrink}</h5>
          <p class="card-text text-muted small mb-1">
            <strong>Category:</strong> ${drink.strCategory || "N/A"}
          </p>
          <p class="card-text small mb-3">
            <strong>Instructions:</strong> ${shortInstructions}
          </p>
          <div class="mt-auto d-flex gap-2">
            <button
              class="btn btn-sm ${isAlreadyAdded ? "btn-success" : "btn-outline-primary"} flex-fill add-group-btn"
              data-id="${drink.idDrink}"
              data-name="${drink.strDrink}"
              data-img="${drink.strDrinkThumb}"
              ${isAlreadyAdded ? "disabled" : ""}
            >
              ${isAlreadyAdded ? "Already Selected" : "Add to Group"}
            </button>
            <button
              class="btn btn-sm btn-outline-secondary flex-fill details-btn"
              data-id="${drink.idDrink}"
            >
              Details
            </button>
          </div>
        </div>
      </div>
    `;

    const addBtn = col.querySelector(".add-group-btn");
    addBtn.addEventListener("click", () => {
      addToGroup(drink, addBtn);
    });

    const detailsBtn = col.querySelector(".details-btn");
    detailsBtn.addEventListener("click", () => {
      showDrinkDetails(drink.idDrink);
    });

    drinksContainer.appendChild(col);
  });
}

// Add to group
function addToGroup(drink, buttonEl) {
  if (selectedGroup.some((item) => item.idDrink === drink.idDrink)) {
    alert("This drink is already added to your group!");
    return;
  }

  if (selectedGroup.length >= MAX_GROUP_SIZE) {
    alert("You cannot add more than 7 drinks to a group!");
    return;
  }

  selectedGroup.push({
    idDrink: drink.idDrink,
    strDrink: drink.strDrink,
    strDrinkThumb: drink.strDrinkThumb,
  });

  // Update button state
  buttonEl.textContent = "Already Selected";
  buttonEl.classList.remove("btn-outline-primary");
  buttonEl.classList.add("btn-success");
  buttonEl.disabled = true;

  renderGroupPanel();
}

function renderGroupPanel() {
  groupCountEl.textContent = selectedGroup.length;

  if (selectedGroup.length === 0) {
    groupList.innerHTML = `
      <p class="text-muted text-center my-3 small">No drinks added yet.</p>
    `;
    return;
  }

  groupList.innerHTML = "";
  selectedGroup.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "row align-items-center py-2 border-bottom";
    row.innerHTML = `
      <div class="col-2 fw-semibold">${index + 1}</div>
      <div class="col-4">
        <img src="${item.strDrinkThumb}" alt="${item.strDrink}" class="group-item-img" />
      </div>
      <div class="col-6 small fw-medium">${item.strDrink}</div>
    `;
    groupList.appendChild(row);
  });
}

clearCart.addEventListener("click", () => {
  selectedGroup = [];
  renderGroupPanel();

  const allAddButtons = document.querySelectorAll(".add-group-btn");
  allAddButtons.forEach((btn) => {
    btn.textContent = "Add to Group";
    btn.classList.remove("btn-success");
    btn.classList.add("btn-outline-primary");
    btn.disabled = false;
  });
});

// Details Modal
async function showDrinkDetails(idDrink) {
  modalTitle.textContent = "Loading...";
  modalBody.innerHTML = `<p class="text-center text-muted my-4">Fetching drink details...</p>`;
  detailsModal.show();

  try {
    const response = await fetch(
      `${API_BASE}/lookup.php?i=${encodeURIComponent(idDrink)}`,
    );
    const data = await response.json();
    const drink = data.drinks ? data.drinks[0] : null;

    if (!drink) {
      modalTitle.textContent = "Error";
      modalBody.innerHTML = `<p class="text-danger">Details not found for this drink.</p>`;
      return;
    }

    // Collect ingredients list
    const ingredients = [];
    for (let i = 1; i <= 15; i++) {
      const ing = drink[`strIngredient${i}`];
      const measure = drink[`strMeasure${i}`];
      if (ing) {
        ingredients.push(measure ? `${measure.trim()} ${ing}` : ing);
      }
    }

    modalTitle.textContent = drink.strDrink;
    modalBody.innerHTML = `
      <div class="row g-3">
        <div class="col-md-5">
          <img src="${drink.strDrinkThumb}" alt="${drink.strDrink}" class="modal-drink-img shadow-sm" />
        </div>
        <div class="col-md-7">
          <h6 class="fw-bold text-primary mb-2">Drink Information</h6>
          <ul class="list-group list-group-flush mb-3">
            <li class="list-group-item px-0"><strong>Name:</strong> ${drink.strDrink}</li>
            <li class="list-group-item px-0"><strong>Category:</strong> ${drink.strCategory || "N/A"}</li>
            <li class="list-group-item px-0"><strong>Alcoholic:</strong> ${drink.strAlcoholic || "N/A"}</li>
            <li class="list-group-item px-0"><strong>Glass Type:</strong> ${drink.strGlass || "N/A"}</li>
            <li class="list-group-item px-0"><strong>Ingredients:</strong> ${ingredients.join(", ") || "N/A"}</li>
          </ul>
          <p class="mb-0"><strong>Instructions:</strong> ${drink.strInstructions || "N/A"}</p>
        </div>
      </div>
    `;
  } catch (error) {
    console.error("Error fetching drink details:", error);
    modalTitle.textContent = "Error";
    modalBody.innerHTML = `<p class="text-danger">Could not load drink details.</p>`;
  }
}
