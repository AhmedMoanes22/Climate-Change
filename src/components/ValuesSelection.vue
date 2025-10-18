<template>
  <div class="h-screen bg-[linear-gradient(to_bottom,_white_50%,_black_50%)]">
    <div class="max-w-4xl mx-auto h-full flex flex-col justify-center p-8">
      <div class="bg-white rounded-xl shadow-lg p-8 animate-fade-in overflow-y-auto">
        <h1 class="text-4xl font-bold text-gray-800 mb-8 text-center animate-pulse">
          Select the Affected Heritage OUVs for Climate Change Significance Analysis
        </h1>

        <div class="space-y-6">
          <!-- Display all categories except "Others" -->
          <div v-for="(category, index) in values.filter(cat => cat.title !== 'Others')" :key="category.title">
            <h2 class="text-2xl font-semibold text-gray-800 mb-3">{{ category.title }}</h2>
            <div class="space-y-3">
              <!-- Custom Multiple Selector -->
              <div class="relative">
                <div 
                  @click="toggleDropdown(index)" 
                  class="flex items-center justify-between p-3 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-black transition duration-300"
                >
                  <span class="text-gray-700">
                    {{ selectedValuesByCategory[index]?.length > 0 ? selectedValuesByCategory[index].join(', ') : 'Select values' }}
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
                  class="absolute z-50 w-full mt-2 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto"
                >
                  <div class="grid grid-cols-2 gap-3 p-3">
                    <div 
                      v-for="item in category.items" 
                      :key="item" 
                      @click.stop="toggleValue(index, item)" 
                      class="flex items-center p-3 hover:bg-gray-50 cursor-pointer transition duration-300"
                    >
                      <input 
                        type="checkbox" 
                        :checked="selectedValuesByCategory[index]?.includes(item)" 
                        class="form-checkbox h-5 w-5 text-blue-500 rounded-md border-2 border-gray-300 focus:ring-blue-500"
                        readonly
                      />
                      <span class="ml-3 text-gray-700">{{ item }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Display "Others" category only if it has items -->
          <div v-if="othersCategory.items.length > 0">
            <h2 class="text-2xl font-semibold text-gray-800 mb-3">{{ othersCategory.title }}</h2>
            <div class="space-y-3">
              <!-- Custom Multiple Selector -->
              <div class="relative">
                <div 
                  @click="toggleDropdown(values.length - 1)" 
                  class="flex items-center justify-between p-3 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-black transition duration-300"
                >
                  <span class="text-gray-700">
                    {{ selectedValuesByCategory[values.length - 1]?.length > 0 ? selectedValuesByCategory[values.length - 1].join(', ') : 'Select values' }}
                  </span>
                  <svg 
                    class="w-5 h-5 text-gray-500 transform transition-transform duration-300" 
                    :class="{ 'rotate-180': isDropdownOpen[values.length - 1] }" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>

                <!-- Dropdown Options -->
                <div 
                  v-if="isDropdownOpen[values.length - 1]" 
                  class="absolute z-50 w-full mt-2 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto"
                >
                  <div class="grid grid-cols-2 gap-3 p-3">
                    <div 
                      v-for="item in othersCategory.items" 
                      :key="item" 
                      @click.stop="toggleValue(values.length - 1, item)" 
                      class="flex items-center p-3 hover:bg-gray-50 cursor-pointer transition duration-300"
                    >
                      <input 
                        type="checkbox" 
                        :checked="selectedValuesByCategory[values.length - 1]?.includes(item)" 
                        class="form-checkbox h-5 w-5 text-blue-500 rounded-md border-2 border-gray-300 focus:ring-blue-500"
                        readonly
                      />
                      <span class="ml-3 text-gray-700">{{ item }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Add new value input (always visible) -->
          <div class="mt-6">
            <input 
              v-model="newValue" 
              @keyup.enter="addNewValue" 
              placeholder="Add a new value " 
              class="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-black"
            />
            <button 
              @click="addNewValue" 
              class="mt-2 w-full bg-black text-white p-2 rounded-lg cursor-pointer transition duration-300"
            >
              Add 
            </button>
          </div>
        </div>

        <!-- Error Message -->
        <p v-if="errorMessage" class="text-red-500 text-center mt-6 font-semibold text-lg">
          {{ errorMessage }}
        </p>

        <!-- Next Button -->
        <div class="button-container">
          <BlobButton @click="navigatePrevious" inverted padding="20px 30px">Previous</BlobButton>
          <BlobButton @click="navigateNext">Next</BlobButton>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from "vue";
import { useRouter } from "vue-router";
import BlobButton from "../components/Button.vue";

const router = useRouter();
const errorMessage = ref("");

// Track selected values by category
const selectedValuesByCategory = ref([]);

// Track dropdown open state by category index
const isDropdownOpen = ref([]);

// Track new value input
const newValue = ref("");

const values = ref([
  {
    title: "Architectural, Aesthetic or Artistic Value",
    items: [
      "Architectural Excellence: Architecture design elements ",
      "Architectural Excellence: Structural Integrity",
      "Architectural Excellence: Architectural Features (Elements that serve structural or functional purposes)",
      "Architectural Excellence: Feautres Representing the Architectural Style of its time",
      "Architectural Excellence: Symbolic Landscapes",
      "Historical Significance: Historical Context",
      "Historical Significance: Role of Monument in Shaping History",
      "Historical Significance:Monument Cultural Symbolism",
      "Artistic Details: Sculpture Details ",
       "Artistic Details: Carvings",
      "Artistic Details: Decorative Elements (ornamental additions)",
      
    ]
  },
  {
    title: "Archaeological Value",
    items: [
      "Historical Context & Cultural Significance",
      "Site Integrity",
      "Archeological materials & survived remains"
      ,"Layers of soil and deposits"
      ,"Construction Techniques: Evidence of ancient building methods and materials"
      ,"Artifact Preservation : Rock art, inscriptions, or decorative motifs found at archaeological sites"
    ]
  },
  {
    title: "Communal Value",
    items: [
      "Monument Symbolism for Cultural Identity",
      "Monument’s Ability to promote Social Cohesion & Inclusivity",
      "Provide Economic & Touristic Benefit",
      "Monument’s Attractiveness"
      ,"Monument's Symbol of Resilience"
    ]
  },
  {
    title: "The Historic Associative Value",
    items: [
      "Monument’s Importance " , " Rarity of the property’s type" , 
      "Authenticity of Features: The degree to which original materials, structures, and designs have been preserved" ,
      "Historical Integrity: The extent to which the site retains its original form and context"
      ,"Monument's Cultural Significance"
    ]
  },
  {
    title: "Urban Value",
    items: [
      "Urban Context:  Relation with surrounding urban fabric",
      "Urban Context: Monument Location",
      "Role of Monument as Focal point / landmark",
      "The monument's accessibility"
      ,"Cultural Significance in the Urban Setting : The monument's role in local cultural events and activities"
      , "Urban Cohesion: The extent to which the monument contributes to a sense of community and cohesion"
    ]
  },
  {
    title: "Others",
    items: [] // Initially empty
  }
]);

// Get the "Others" category
const othersCategory = computed(() => values.value.find(cat => cat.title === "Others"));

// Initialize selectedValuesByCategory and isDropdownOpen
values.value.forEach((_, index) => {
  selectedValuesByCategory.value[index] = [];
  isDropdownOpen.value[index] = false;
});

// Toggle dropdown visibility
const toggleDropdown = (index) => {
  // Close all other dropdowns
  isDropdownOpen.value = isDropdownOpen.value.map((_, i) => i === index ? !isDropdownOpen.value[i] : false);
};

// Toggle value selection
const toggleValue = (index, item) => {
  const selectedValues = selectedValuesByCategory.value[index];
  if (selectedValues.includes(item)) {
    selectedValuesByCategory.value[index] = selectedValues.filter(value => value !== item);
  } else {
    selectedValuesByCategory.value[index].push(item);
  }
};

// Add new value to "Others" category
const addNewValue = () => {
  if (newValue.value.trim() !== "") {
    const valueToAdd = newValue.value.trim();
    if (!othersCategory.value.items.includes(valueToAdd)) {
      othersCategory.value.items.push(valueToAdd);
      const othersIndex = values.value.indexOf(othersCategory.value);
      selectedValuesByCategory.value[othersIndex].push(valueToAdd);
      newValue.value = ""; // Clear input after adding
    } else {
      errorMessage.value = "This value already exists in the list.";
    }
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
  const allSelectedValues = selectedValuesByCategory.value.flat();
  if (allSelectedValues.length === 0) {
    errorMessage.value = "Please select at least one value before proceeding.";
    return;
  }
  errorMessage.value = "";

  // Filter selected values by category
  const selectedCategories = values.value.map((category, index) => ({
    title: category.title,
    items: selectedValuesByCategory.value[index]
  })).filter(category => category.items.length > 0);

  // Save selected values to localStorage
  localStorage.setItem("selectedValues", JSON.stringify(selectedCategories));

  // Navigate to the next page
  router.push("/result");
};
</script>

<style scoped>
/* Custom styles */
.animate-pulse {
  animation: pulse 8s infinite;
}

.grid {
  display: grid;
}

.grid-cols-2 {
  grid-template-columns: repeat(2, 1fr);
}

.gap-3 {
  gap: 0.75rem;
}
</style>