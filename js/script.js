import { loadPlants } from "./plants.js";
import { getCityCoordinates, getWeather } from "./weather.js";

// DATA

let plants;

const savedPlants = localStorage.getItem("plants");

if (savedPlants) {
  plants = JSON.parse(savedPlants);
} else {
  plants = await loadPlants();
}

function savePlants() {
  localStorage.setItem("plants", JSON.stringify(plants));
}

// ELEMENTS

const plantsContainer = document.getElementById("plants-container");
const totalPlants = document.getElementById("total-plants");
const totalUnits = document.getElementById("total-units");
const cityInput = document.getElementById("city-input");
const searchWeatherBtn = document.getElementById("search-weather-btn");
const categoryFilter = document.getElementById("category-filter");
const searchInput = document.getElementById("search-input");
const weatherResult = document.getElementById("weather-result");
const inventoryValue = document.getElementById("inventory-value");
const sortFilter = document.getElementById("sort-filter");

// MODAL ELEMENTS

const addPlantBtn = document.getElementById("add-plant-btn");
const plantModal = document.getElementById("plant-modal");
const categorySelect = document.getElementById("plant-category");
const customCategory = document.getElementById("custom-category");
const plantForm = document.getElementById("plant-form");
const closeModalBtn = document.getElementById("modal-close-btn");

let editingPlantId = null;

// DISPLAY PLANTS

function displayPlants(searchText = "") {
  plantsContainer.innerHTML = "";

  let foundPlants = 0;
  let sortedPlants = [...plants];

  totalPlants.textContent = plants.length;

  let unitsCount = 0;
  let inventoryCount = 0;

  // SORT PLANTS

  if (sortFilter.value === "name-asc") {
    sortedPlants.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (sortFilter.value === "name-desc") {
    sortedPlants.sort((a, b) => b.name.localeCompare(a.name));
  }

  if (sortFilter.value === "price") {
    sortedPlants.sort((a, b) => a.price - b.price);
  }

  if (sortFilter.value === "price-desc") {
    sortedPlants.sort((a, b) => b.price - a.price);
  }

  if (sortFilter.value === "quantity") {
    sortedPlants.sort((a, b) => a.quantity - b.quantity);
  }

  if (sortFilter.value === "quantity-desc") {
    sortedPlants.sort((a, b) => b.quantity - a.quantity);
  }

  sortedPlants.forEach((plant) => {
    const card = document.createElement("div");
    const lowStock = plant.quantity <= 5;

    unitsCount += plant.quantity;
    inventoryCount += plant.price * plant.quantity;

    const matchesSearch =
      plant.name.toLowerCase().includes(searchText) ||
      plant.scientificName.toLowerCase().includes(searchText);

    const matchesCategory =
      categoryFilter.value === "" || plant.category === categoryFilter.value;

    if (!matchesSearch || !matchesCategory) {
      return;
    }

    foundPlants++;

    card.className = "bg-[#F4F6EF] rounded-xl p-4 shadow-sm";

    card.innerHTML = `
      <h3 class="text-lg font-bold text-[#174D38]">${plant.name}</h3>
      <p class="text-sm text-[#71816F] italic">${plant.scientificName}</p>
      <img src="${plant.image}" alt="${plant.name}" class="w-full h-48 object-cover rounded-lg mt-3">
      <p class="text-sm text-[#43865C] mt-3">${plant.category}</p>
      <p class="font-bold text-[#174D38] mt-2">${plant.price} DH</p>
      <p class="text-sm text-[#43865C] mt-3">Quantité en stock : ${plant.quantity}</p>
      <p class="text-sm text-[#43865C] font-semibold underline">Arrosage : ${plant.watering}</p>
      <p class="text-sm text-[#43865C] font-semibold underline">Exposition : ${plant.exposition}</p>

      ${lowStock ? '<p class="text-red-600 font-bold mt-2">Stock faible !</p>' : ""}
      <button type="button" data-id="${plant.id}" class="edit-plant-btn mt-4 w-full bg-[#174D38] text-white py-2 rounded-lg font-medium hover:bg-[#123D2D] transition">Modifier la plante</button>
      <button type="button" data-id="${plant.id}" class="delete-plant-btn mt-2 w-full bg-red-600 text-white py-2 rounded-lg font-medium hover:bg-red-700 transition">Supprimer la plante</button>
    `;

    plantsContainer.appendChild(card);
  });

  // EDIT PLANT

  const editButtons = document.querySelectorAll(".edit-plant-btn");

  editButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const plantId = button.dataset.id;
      const plant = plants.find((plant) => String(plant.id) === plantId);

      editingPlantId = plant.id;
      plantModal.classList.remove("hidden");

      document.getElementById("plant-name").value = plant.name;
      document.getElementById("scientific-name").value = plant.scientificName;
      document.getElementById("plant-price").value = plant.price;
      document.getElementById("plant-quantity").value = plant.quantity;
      document.getElementById("plant-exposition").value = plant.exposition;
      document.getElementById("plant-watering").value = plant.watering;
      document.getElementById("plant-image").value = plant.image;

      if (categorySelect.querySelector(`option[value="${plant.category}"]`)) {
        categorySelect.value = plant.category;
        customCategory.classList.add("hidden");
      } else {
        categorySelect.value = "Other";
        customCategory.classList.remove("hidden");
        customCategory.value = plant.category;
      }
    });
  });

  // DELETE PLANT

  const deleteButtons = document.querySelectorAll(".delete-plant-btn");

  deleteButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const plantId = button.dataset.id;

      const plantIndex = plants.findIndex(
        (plant) => String(plant.id) === plantId,
      );

      const confirmation = confirm(
        "Voulez-vous vraiment supprimer cette plante ?",
      );

      if (confirmation) {
        plants.splice(plantIndex, 1);
        savePlants();
        displayPlants(searchInput.value.toLowerCase());
      }
    });
  });

  // EMPTY STATE

  if (foundPlants === 0) {
    plantsContainer.innerHTML = "<p>Aucune plante trouvée !</p>";
  }

  // UPDATE DASHBOARD

  totalUnits.textContent = unitsCount;
  inventoryValue.textContent = inventoryCount.toFixed(2) + " DH";
}

displayPlants();

// OPEN MODAL

addPlantBtn.addEventListener("click", () => {
  editingPlantId = null;
  plantForm.reset();
  customCategory.classList.add("hidden");
  plantModal.classList.remove("hidden");
});

// CLOSE MODAL

closeModalBtn.addEventListener("click", () => {
  plantModal.classList.add("hidden");
});

// ADD + EDIT PLANT

plantForm.addEventListener("submit", (e) => {
  e.preventDefault();

  // VALIDATE NAME

  const plantName = document.getElementById("plant-name").value;
  const nameRegex = /^[a-zA-ZÀ-ÿ\s]+$/;

  if (!nameRegex.test(plantName)) {
    alert("Veuillez saisir un nom de plante valide.");
    return;
  }

  // VALIDATE SCIENTIFIC NAME

  const scientificName = document.getElementById("scientific-name").value;
  const scientificNameRegex = /^[a-zA-ZÀ-ÿ\s]+$/;

  if (!scientificNameRegex.test(scientificName)) {
    alert("Veuillez saisir un nom scientifique valide.");
    return;
  }

  // PLANT INFORMATION

  let category;

  if (categorySelect.value === "Other") {
    category = customCategory.value.trim();
  } else {
    category = categorySelect.value;
  }

  if (category === "") {
    alert("Veuillez saisir une catégorie valide.");
    return;
  }

  const price = document.getElementById("plant-price").value;
  const quantity = document.getElementById("plant-quantity").value;
  const exposition = document.getElementById("plant-exposition").value;
  const watering = document.getElementById("plant-watering").value;
  const image = document.getElementById("plant-image").value;

  // VALIDATE PRICE + QUANTITY

  if (Number(price) <= 0) {
    alert("Le prix doit être supérieur à 0.");
    return;
  }

  if (Number(quantity) < 0 || !Number.isInteger(Number(quantity))) {
    alert("La quantité doit être un nombre entier supérieur ou égal à 0.");
    return;
  }

  // CREATE PLANT OBJECT

  const newPlant = {
    id: plants.length + 1,
    name: plantName,
    scientificName: scientificName,
    category: category,
    exposition: exposition,
    watering: watering,
    quantity: Number(quantity),
    price: Number(price),
    image: image,
  };

  // SAVE PLANT

  if (editingPlantId !== null) {
    const plant = plants.find((plant) => plant.id === editingPlantId);

    plant.name = plantName;
    plant.scientificName = scientificName;
    plant.category = category;
    plant.exposition = exposition;
    plant.watering = watering;
    plant.price = Number(price);
    plant.quantity = Number(quantity);
    plant.image = image;
  } else {
    plants.push(newPlant);
  }
  savePlants();

  // REFRESH + CLOSE MODAL

  displayPlants(searchInput.value.toLowerCase());

  plantModal.classList.add("hidden");
  plantForm.reset();
  customCategory.classList.add("hidden");
});

// CUSTOM CATEGORY

categorySelect.addEventListener("change", () => {
  if (categorySelect.value === "Other") {
    customCategory.classList.remove("hidden");
  } else {
    customCategory.classList.add("hidden");
  }
});

// WEATHER

async function searchWeather() {
  const cityName = cityInput.value.trim();

  if (cityName === "") {
    weatherResult.textContent = "Veuillez saisir le nom d'une ville.";
    return;
  }

  weatherResult.textContent = "Chargement de la météo...";

  try {
    const city = await getCityCoordinates(cityName);

    if (city === null) {
      weatherResult.textContent = "Ville introuvable.";
      return;
    }

    const weather = await getWeather(city.latitude, city.longitude);

    localStorage.setItem("weatherCity", cityName);

    let advice;

    if (weather.temperature_2m <= 2) {
      advice = "Risque de gel : protégez les plantes sensibles.";
    } else if (weather.temperature_2m >= 35) {
      advice = "Forte chaleur : surveillez l'hydratation des plantes.";
    } else if (weather.wind_speed_10m >= 40) {
      advice = "Vent fort : protégez les jeunes plantes.";
    } else if (weather.precipitation > 0) {
      advice = "Risque de pluie : réduisez l'arrosage en extérieur.";
    } else {
      advice = "Conditions normales : continuez l'arrosage habituel.";
    }

    weatherResult.innerHTML = `
      <h3 class="text-xl font-bold text-[#174D38]">${city.name}</h3>
      <p>Température : ${weather.temperature_2m}°C</p>
      <p>Vitesse du vent : ${weather.wind_speed_10m} km/h</p>
      <p>Précipitations : ${weather.precipitation} mm</p>
      <span class="font-bold">${advice}</span>
    `;
  } catch (error) {
    weatherResult.textContent = "Impossible de charger la météo. Veuillez réessayer.";
  }
}

searchWeatherBtn.addEventListener("click", searchWeather);

// GET LAST CITY SEARCHED

const savedCity = localStorage.getItem("weatherCity");

if (savedCity) {
  cityInput.value = savedCity;
  searchWeather();
} // SEARCH PLANTS

searchInput.addEventListener("input", () => {
  const searchText = searchInput.value.toLowerCase();
  displayPlants(searchText);
});

// FILTER PLANTS

categoryFilter.addEventListener("change", () => {
  const searchText = searchInput.value.toLowerCase();
  displayPlants(searchText);
});

// SORT PLANTS

sortFilter.addEventListener("change", () => {
  const searchText = searchInput.value.toLowerCase();
  displayPlants(searchText);
});