
import { loadPlants } from "./plants.js";

const plants = await loadPlants();

const plantsContainer = document.getElementById("plants-container");

function displayPlants() {
    plantsContainer.innerHTML = '';

    plants.forEach((plant) => {
        const card = document.createElement("div");

        card.className = "bg-[#F4F6EF] rounded-xl p-4 shadow-sm";

        card.innerHTML = `
            <h3 class="text-lg font-bold text-[#174D38]">${plant.name}</h3>

            <p class="text-sm text-[#71816F] italic">${plant.scientificName}</p>

            <img src="${plant.image}" alt="${plant.name}" class="w-full h-48 object-cover rounded-lg mt-3">

            <p class="text-sm text-[#43865C] mt-3">${plant.category}</p>

            <p class="font-bold text-[#174D38] mt-2">${plant.price} DH</p>

            <p class="text-sm text-[#71816F] mt-1">Stock: ${plant.quantity} units</p>
        `;

        plantsContainer.appendChild(card);
    });
}

displayPlants();
