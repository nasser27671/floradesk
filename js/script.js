import { loadPlants } from "./plants.js";

const plants = await loadPlants();

const plantsContainer = document.getElementById("plants-container");
const totalPlants = document.getElementById("total-plants");
const totalUnits = document.getElementById("total-units");
const inventoryValue = document.getElementById("inventory-value");

// affichage

function displayPlants() {
  plantsContainer.innerHTML = "";

  totalPlants.textContent = plants.length;

  let unitsCount = 0;
  let inventoryCount = 0;

  plants.forEach((plant) => {
    const card = document.createElement("div");
    const lowStock = plant.quantity <= 5;

    unitsCount += plant.quantity;
    inventoryCount += plant.price * plant.quantity;

    card.className = "bg-[#F4F6EF] rounded-xl p-4 shadow-sm";

    card.innerHTML = `
      <h3 class="text-lg font-bold text-[#174D38]">${plant.name}</h3>
      <p class="text-sm text-[#71816F] italic">${plant.scientificName}</p>
      <img src="${plant.image}" alt="${plant.name}" class="w-full h-48 object-cover rounded-lg mt-3">
      <p class="text-sm text-[#43865C] mt-3">${plant.category}</p>
      <p class="font-bold text-[#174D38] mt-2">${plant.price} DH</p>
      <p class="text-sm text-[#71816F] mt-1">Stock: ${plant.quantity} units</p>
      ${lowStock ? '<p class="text-red-600 font-bold mt-2">Low stock!</p>' : ""}
    `;

    plantsContainer.appendChild(card);
  });

  totalUnits.textContent = unitsCount;
  inventoryValue.textContent = inventoryCount.toFixed(2) + " DH";
}

displayPlants();

// modal

const addPlantBtn = document.getElementById("add-plant-btn");
const plantModal = document.getElementById("plant-modal");
const categorySelect = document.getElementById("plant-category");
const customCategory = document.getElementById("custom-category");

addPlantBtn.addEventListener("click", () => {
  plantModal.classList.remove("hidden");
});

const closeModalBtn = document.getElementById("modal-close-btn");

closeModalBtn.addEventListener("click", () => {
  plantModal.classList.add("hidden");
});

// new plant add

const plantForm = document.getElementById("plant-form");

plantForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const plantName = document.getElementById("plant-name").value;
  const nameRegex = /^[a-zA-ZÀ-ÿ\s]+$/;

  if (!nameRegex.test(plantName)) {
    alert("Please enter a valid plant name");
    return;
  }

  const scientificName = document.getElementById("scientific-name").value;
  const scientificNameRegex = /^[a-zA-ZÀ-ÿ\s]+$/;

  if (!scientificNameRegex.test(scientificName)) {
    alert("Please enter a valid scientific name");
    return;
  }

  let category;

  if (categorySelect.value === "Other") {
    category = customCategory.value.trim();
  } else {
    category = categorySelect.value;
  }

  if (category === "") {
    alert("Please enter a valid category");
    return;
  }

  const price = document.getElementById("plant-price").value;
  const quantity = document.getElementById("plant-quantity").value;
  const exposition = document.getElementById("plant-exposition").value;
  const watering = document.getElementById("plant-watering").value;
  const image = document.getElementById("plant-image").value;

  if (Number(price) <= 0) {
    alert("Price must be greater than 0");
    return;
  }

  if (Number(quantity) < 0 || !Number.isInteger(Number(quantity))) {
    alert("Quantity must be a whole number greater than or equal to 0");
    return;
  }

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

  plants.push(newPlant);

  displayPlants();

  plantModal.classList.add("hidden");
  plantForm.reset();
  customCategory.classList.add("hidden");
});

// custom category

categorySelect.addEventListener("change", () => {
  if (categorySelect.value === "Other") {
    customCategory.classList.remove("hidden");
  } else {
    customCategory.classList.add("hidden");
  }
});
