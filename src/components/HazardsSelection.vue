<template>
  <div class="p-8 h-screen bg-[linear-gradient(to_bottom,_white_50%,_black_50%)]  grid justify-center content-center">
    <div class="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8 animate-fade-in border-b-4 border-l-4  border-r-4 border-black">
      <h1 class="text-4xl font-bold text-gray-800 mb-8 text-center animate-pulse">
        Identify Relevant Climate Change Stressors
      </h1>

      <!-- Grid container for categories -->
      <div class="grid grid-cols-2 gap-6">
        <div v-for="(category, index) in hazardCategories" :key="index" class="space-y-6">
          <h2 class="text-2xl font-semibold text-gray-800 mb-3">{{ category.title }}</h2>
          <div class="space-y-3">
            <!-- Custom Multiple Selector -->
            <div class="relative">
              <div 
                @click="toggleDropdown(index)" 
                class="flex items-center justify-between p-3 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-black transition duration-300"
              >
                <span class="text-gray-700">
                  {{ selectedHazardsByCategory[index]?.length > 0 ? selectedHazardsByCategory[index].join(', ') : 'Select hazards' }}
                </span>
                <svg 
                  class="w-5 h-5 text-gray-500 transform transition-transform duration-300" 
                  :class="{ 'rotate-180': isDropdownOpen[index] }" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>

              <!-- Dropdown Options -->
              <div 
                v-if="isDropdownOpen[index]" 
                class="grid grid-cols-2 absolute z-50 w-full mt-2 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto"
              >
                <div 
                  v-for="hazard in category.items" 
                  :key="hazard" 
                  @click.stop="toggleHazard(index, hazard)" 
                  class="flex items-center p-3 hover:bg-gray-50 cursor-pointer transition duration-300"
                >

                  <input 
                    type="checkbox" 
                    :checked="selectedHazardsByCategory[index]?.includes(hazard)" 
                    class="form-checkbox h-5 w-5 text-blue-500 rounded-md border-2 border-gray-300 focus:ring-blue-500"
                    readonly
                  />
                  <span class="ml-3 text-gray-700">{{ hazard }}</span>
                </div>
                  <div v-if="category.title === 'Others'" class="mt-4 flex items-center gap-2">
              <input 
                v-model="newHazard" 
                @keyup.enter="addNewHazard(index)" 
                placeholder="Add new hazard" 
                class="flex-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-black"
              />
              <button 
                @click="addNewHazard(index)" 
                class="bg-black text-white p-2 rounded-lg cursor-pointer transition duration-300"
              >
                Add Hazard
              </button>
            </div>
              </div>
            </div>

            <!-- Add new hazard input for "Others" category (visible always) -->
            <div v-if="category.title === 'Others'" class="mt-4 flex items-center gap-2">
              <input 
                v-model="newHazard" 
                @keyup.enter="addNewHazard(index)" 
                placeholder="Add new hazard" 
                class="flex-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-black"
              />
              <button 
                @click="addNewHazard(index)" 
                class="bg-black text-white p-2 rounded-lg cursor-pointer transition duration-300"
              >
                Add Hazard
              </button>
            </div>
          </div>
        </div>
      </div>

      <p v-if="errorMessage" class="text-red-500 text-center mt-6 font-semibold text-lg">
        {{ errorMessage }}
      </p>

      <div class="button-container">
        <BlobButton @click="navigatePrevious" inverted padding="20px 30px">Previous</BlobButton>
        <BlobButton @click="navigateNext">Next</BlobButton>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import BlobButton from "../components/Button.vue";

const router = useRouter();
const errorMessage = ref("");
const newHazard = ref(""); // Track new hazard input

// Track selected hazards by category
const selectedHazardsByCategory = ref([]);

// Track dropdown open state by category index
const isDropdownOpen = ref([]);

const hazardCategories = [
  { title: "Heat & Cold", items: ["Mean Air Temperature", "Extreme Heat", "Relative Humidity" , "Urban Heat Island Effect" ,"Frost and Thaw Cycles"] },
  { title: "Wet & Dry", items: ["Precipitation & Rainfall", "Aridity", "Fire Weather" ,"Drought"] },
  { title: "Wind", items: ["Wind speed", "Sand & Dust Storm", "Severe Wind Storms" , "Hurricanes and Typhoons"] },
  { title: "Marine and Aquatic Drivers", items: ["Flooding", "Sea Level Rise", "Saltwater Intrusion" ,"Coastal Erosion","Ocean Acidification"] },
  { title: "Others", items: ["Air Pollution", "Radiation At Surface", "Changes In Soil Chemistry" ,"Soil Erosion","Lightning Strikes","Biodiversity Loss"] },
];

// Initialize selectedHazardsByCategory and isDropdownOpen
hazardCategories.forEach((_, index) => {
  selectedHazardsByCategory.value[index] = [];
  isDropdownOpen.value[index] = false;
});

// Toggle dropdown visibility
const toggleDropdown = (index) => {
  // Close all other dropdowns
  isDropdownOpen.value = isDropdownOpen.value.map((_, i) => i === index ? !isDropdownOpen.value[i] : false);
};

// Toggle hazard selection
const toggleHazard = (index, hazard) => {
  const selectedHazards = selectedHazardsByCategory.value[index];
  if (selectedHazards.includes(hazard)) {
    selectedHazardsByCategory.value[index] = selectedHazards.filter(item => item !== hazard);
  } else {
    selectedHazardsByCategory.value[index].push(hazard);
  }
};

// Add new hazard to "Others" category
const addNewHazard = (index) => {
  if (newHazard.value.trim() !== "") {
    hazardCategories[index].items.push(newHazard.value.trim());
    selectedHazardsByCategory.value[index].push(newHazard.value.trim());
    newHazard.value = ""; // Clear input after adding
  }
};

// Close dropdowns when clicking outside
const closeDropdownsOnClickOutside = (event) => {
  if (!event.target.closest('.relative')) {
    isDropdownOpen.value = isDropdownOpen.value.map(() => false);
  }
};

// Add event listener for clicking outside
onMounted(() => {
  document.addEventListener('click', closeDropdownsOnClickOutside);
});

// Cleanup event listener
onUnmounted(() => {
  document.removeEventListener('click', closeDropdownsOnClickOutside);
});

const navigatePrevious = () => {
  window.history.back()
};

// Navigate to the next page
const navigateNext = () => {
  const allSelectedHazards = selectedHazardsByCategory.value.flat();
  if (allSelectedHazards.length === 0) {
    errorMessage.value = "Please select at least one hazard before proceeding.";
    return;
  }
  errorMessage.value = "";

  // Filter selected hazards by category
  const selectedCategories = hazardCategories.map((category, index) => ({
    title: category.title,
    items: selectedHazardsByCategory.value[index]
  })).filter(category => category.items.length > 0);

  // Save selected hazards to localStorage
  localStorage.setItem("selectedHazards", JSON.stringify(selectedCategories));
  console.log("selectedHazards", selectedCategories);

  // Navigate to the next page
  router.push("/hazard-table");
};
</script>

<style scoped>
/* تنسيقات خاصة بالمكون */
.min-h-screen {
  background-color: transparent; /* تأكد من أن الخلفية شفافة */
}
</style>