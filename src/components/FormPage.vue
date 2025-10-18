<template>
  <div class="min-h-screen bg-[linear-gradient(to_bottom,_white_50%,_black_50%)] p-8 font-poppins overflow-y-auto">
    <div id="form" class="container mx-auto bg-white p-8 rounded-lg shadow-2xl animate-fade-in-up">
      <h1 class="text-4xl font-bold text-gray-800 mb-8 text-center animate-pulse drop-shadow-lg">
        Risk Identification
      </h1>

      <!-- Custom Error Message -->
      <div v-if="showError" class="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg animate-slide-in" style="z-index: 500;">
        {{ errorMessage }}
      </div>

      <!-- Site Classification -->
      <div class="grid grid-cols-2 gap-4">
        <div class="mb-8" style="z-index: 10;">
          <label class="block text-gray-700 font-semibold mb-2">Site Classification</label>
          <select
            v-model="formData.siteClassification"
            class="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-gray-500 focus:ring-2 focus:ring-gray-200 transition duration-300 bg-white shadow-sm hover:shadow-md hover-effect"
          >
            <option value="" disabled selected>Choose a classification</option>
            <option value="whole-site">Whole Site</option>
            <option value="specific-building">Specific Building</option>
            <option value="specific-element">Specific/Single Element</option>
          </select>
        </div>

        <!-- Monument Type Dropdown -->
        <div class="mb-8" style="z-index: 10;">
          <label class="block text-gray-700 font-semibold mb-2">Monument Type</label>
          <select
            v-model="formData.monumentType"
            class="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-gray-500 focus:ring-2 focus:ring-gray-200 transition duration-300 bg-white shadow-sm hover:shadow-md hover-effect"
          >
            <option value="" disabled selected>Select a type</option>
            <option value="historic">Single Monument</option>
            <option value="religious">Group Of Buildings</option>
            <option value="cultural">Archeological Site</option>
          </select>
        </div>
      </div>

      <!-- Name Input -->
      <div class="relative mb-8" style="z-index: 10;">
        <input
          v-model="formData.name"
          type="text"
          id="floating_outlined"
          class="block px-3 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border-2 border-gray-300 appearance-none focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-gray-500 peer transition duration-300 shadow-sm hover:shadow-md input-focus-effect"
          placeholder=" "
        />
        <label
          for="floating_outlined"
          class="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-gray-700 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-1"
        >
          Site Name
        </label>
      </div>

      <!-- Location on Map -->
      <div class="mb-8" style="z-index: 1;">
        <label class="block text-gray-700 font-semibold mb-2">Location on Map</label>
        <MapComponent @location-selected="handleLocationSelected" />
      </div>

      <!-- Address Input -->
      <div class="relative mb-8" style="z-index: 10;">
        <input
          v-model="formData.address"
          type="text"
          id="floating_outlined_address"
          class="block px-3 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border-2 border-gray-300 appearance-none focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-gray-500 peer transition duration-300 shadow-sm hover:shadow-md input-focus-effect"
          placeholder=" "
        />
        <label
          for="floating_outlined_address"
          class="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-gray-700 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-1"
        >
          Address
        </label>
      </div>

      <!-- Year Built Input -->
      <div class="relative mb-8" style="z-index: 10;">
        <input
          v-model="formData.yearBuilt"
          type="text"
          id="floating_outlined_year"
          class="block px-3 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border-2 border-gray-300 appearance-none focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-gray-500 peer transition duration-300 shadow-sm hover:shadow-md input-focus-effect"
          placeholder=" "
        />
        <label
          for="floating_outlined_year"
          class="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-gray-700 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-1"
        >
          Year Built (Optional)
        </label>
      </div>

      <!-- Description of Cultural Significance -->
      <div class="relative mb-8" style="z-index: 10;">
        <label class="block text-gray-700 font-semibold mb-2">
          Description of Cultural Significance
        </label>
        <div class="relative">
          <!-- Div to Display Selected Values -->
          <div
            @click.stop="toggleDropdown" 
            class="w-full font-bold p-3 border-2 border-gray-300 rounded-lg focus:border-gray-500 focus:ring-2 focus:ring-gray-200 transition duration-300 bg-white shadow-sm hover:shadow-md text-left cursor-pointer flex flex-wrap gap-2"
          >
            <span
              v-for="(value, index) in formData.description.filter(v => v !== 'OTHER')" 
              :key="index"
              class="bg-gray-100 px-2 py-1 rounded-lg text-sm"
            >
              {{ value }}
            </span>
            <span v-if="formData.description.length === 0" class="text-gray-400">
              Select options
            </span>
          </div>
          <!-- Dropdown Menu with Checkboxes -->
          <div
            v-if="isDropdownOpen"
            class="absolute mt-2 w-full bg-white border border-gray-300 rounded-lg shadow-lg z-20 max-h-60 overflow-y-auto"
          >
            <div class="p-2 grid grid-cols-3">
              <label
                v-for="option in culturalSignificanceOptions"
                :key="option.value"
                class="flex items-center p-2 hover:bg-gray-100 rounded-lg"
              >
                <input
                  type="checkbox"
                  :value="option.value"
                  v-model="formData.description"
                  class="mr-2"
                />
                <span>{{ option.label }}</span>
              </label>
              <!-- خيار OTHER -->
              <label class="flex items-center p-2 hover:bg-gray-100 rounded-lg">
                <input
                  type="checkbox"
                  value="OTHER"
                  v-model="formData.description"
                  class="mr-2"
                />
                <span>OTHER</span>
              </label>
            </div>
          </div>
        </div>
        <!-- حقل الإدخال لإضافة خيارات أخرى -->
        <div v-if="formData.description.includes('OTHER')" class="mt-4">
          <input
            v-model="newOption"
            type="text"
            placeholder="new Cultural Significance"
            class="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-gray-500 focus:ring-2 focus:ring-gray-200 transition duration-300 bg-white shadow-sm hover:shadow-md"
            @keyup.enter="addNewOption" 
          />
        </div>
      </div>

      <!-- Buttons -->
      <div class="button-container">
        <BlobButton @click="navigatePrevious" padding="20px 30px">Previous</BlobButton>
        <BlobButton @click="validateForm">Next</BlobButton>
      </div>

      <!-- Exit Modal -->
      <div v-if="showExitModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center" style="z-index: 1000;">
        <div class="bg-white p-6 rounded-lg shadow-xl w-96 animate-slide-in">
          <h2 class="text-lg font-semibold text-gray-800 mb-4">Exit Assessment</h2>
          <p class="text-gray-600">Are you sure you want to leave? Your progress might be lost.</p>
          <div class="mt-4 flex justify-end space-x-2">
            <button @click="showExitModal = false" class="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 transition duration-300">Cancel</button>
            <button @click="confirmExit" class="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-800 transition duration-300">Exit</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from "vue";
import { useRouter } from "vue-router";
import MapComponent from "../components/MapComponent.vue";
import BlobButton from "../components/Button.vue";
import { useFormStore } from "../stores/formStore.js";

const formStore = useFormStore();
const router = useRouter();

const formData = ref({
  monumentType: "",
  name: "",
  yearBuilt: "",
  description: [],
  siteClassification: "",
  location: null,
  address: "",
});

const isDropdownOpen = ref(false);
const showExitModal = ref(false);
const showError = ref(false);
const errorMessage = ref("");
const newOption = ref("");

const culturalSignificanceOptions = ref([
  { "value": "Symbol of strength, perseverance or national identity.", "label": "Symbol of Strength, Perseverance or National Identity" },
  { "value": "Represents the area's rich history", "label": "Represents the Area's Rich History" },
  { "value": "Symbol of the afterlife and religious beliefs", "label": "Symbol of the Afterlife and Religious Beliefs" },
  { "value": "One of the Seven Wonders of the Ancient World", "label": "One of the Seven Wonders of the Ancient World" },
  { "value": "UNESCO World Heritage Site", "label": "UNESCO World Heritage Site" },
  { "value": "Significant archaeological and spiritual site", "label": "Significant Archaeological and Spiritual Site" },
  { "value": "Represents key historical events or eras", "label": "Represents Key Historical Events or Eras" },
  { "value": "Built as a memorial for significant people or moments", "label": "Built as a Memorial for Significant People or Moments" },
  { "value": "Symbolizes the rise and fall of civilizations", "label": "Symbolizes the Rise and Fall of Civilizations" },
  { "value": "Represents unique engineering and design techniques", "label": "Represents Unique Engineering and Design Techniques" },
  { "value": "Reflects the architectural style of a specific era or culture fusion", "label": "Reflects the Architectural Style of a Specific Era or Culture Fusion" },
  { "value": "Built using advanced construction methods for its time", "label": "Built Using Advanced Construction Methods for Its Time" },
  { "value": "Represents religious beliefs, mythology, or sacred traditions", "label": "Represents Religious Beliefs, Mythology, or Sacred Traditions" },
  { "value": "Holds deep spiritual significance for a particular community", "label": "Holds Deep Spiritual Significance for a Particular Community" },
  { "value": "Features carvings, paintings, or sculptures that tell stories", "label": "Features Carvings, Paintings, or Sculptures That Tell Stories" },
  { "value": "Embodies traditional artistic styles and craftsmanship", "label": "Embodies Traditional Artistic Styles and Craftsmanship" },
  { "value": "Demonstrates early scientific advancements in construction", "label": "Demonstrates Early Scientific Advancements in Construction" },
   { "value": "Built through immense effort, labor, or dedication", "label": "Built Through Immense Effort, Labor, or Dedication" },
  { "value": "Survived wars, disasters, or time to remain a cultural icon", "label": "Survived Wars, Disasters, or Time to Remain a Cultural Icon" },
  { "value": "Represents the endurance of human creativity and ambition", "label": "Represents the Endurance of Human Creativity and Ambition" },
  { "value": "Recognized as a site of outstanding universal value", "label": "Recognized as a Site of Outstanding Universal Value" },
  { "value": "Attracts international recognition and preservation efforts", "label": "Attracts International Recognition and Preservation Efforts" },
]);

const selectedValuesText = computed(() => {
  return formData.value.description
    .filter(v => v !== "OTHER")
    .map((value) => {
      const option = culturalSignificanceOptions.value.find(
        (opt) => opt.value === value
      );
      return option ? option.label : "";
    })
    .join(", ");
});

const toggleDropdown = () => {
  isDropdownOpen.value = !isDropdownOpen.value;
};

const addNewOption = () => {
  if (newOption.value.trim() !== "") {
    formData.value.description.push(newOption.value.trim());
    culturalSignificanceOptions.value.push({
      value: newOption.value.trim(),
      label: newOption.value.trim(),
    });
    newOption.value = "";
  }
};

const closeDropdown = (event) => {
  if (!event.target.closest(".relative")) {
    isDropdownOpen.value = false;
  }
};

onMounted(() => {
  const savedData = localStorage.getItem("formData");
  if (savedData) {
    formData.value = JSON.parse(savedData);
  }
  window.addEventListener("click", closeDropdown);
});

onBeforeUnmount(() => {
  window.removeEventListener("click", closeDropdown);
});

const handleLocationSelected = (location) => {
  if (location) {
    formData.value.location = location;
    formData.value.address = location.address || location.name;
  console.log("Selected Location:", formData.value.location);
  } else {
    formData.value.location = null;
    formData.value.address = "";
  }
};

const validateForm = () => {
  if (!formData.value.monumentType) {
    errorMessage.value = "Please select a monument type.";
    showError.value = true;
    return;
  }
  if (!formData.value.name) {
    errorMessage.value = "Please enter the site name.";
    showError.value = true;
    return;
  }
  if (formData.value.description.length === 0) {
    errorMessage.value = "Please select at least one cultural significance.";
    showError.value = true;
    return;
  }
  if (!formData.value.siteClassification) {
    errorMessage.value = "Please select a site classification.";
    showError.value = true;
    return;
  }
  if (!formData.value.address) {
    errorMessage.value = "Please enter the address.";
    showError.value = true;
    return;
  }

  formStore.setFormData(formData.value);
  console.log("✅ Data saved:", formStore.formData);

  showError.value = false;
  localStorage.setItem("formData", JSON.stringify(formData.value));

  document.querySelector('.container').classList.add('fade-out');
  setTimeout(() => {
    router.push("/hazard-selection");
  }, 500);
};

const navigatePrevious = () => {
  showExitModal.value = false;
  window.onpopstate = null;
  router.push("/");
};

const confirmExit = () => {
  localStorage.removeItem("formData");
  showExitModal.value = false;
  router.push("/");
};

watch(
  formData,
  (newValue) => {
    localStorage.setItem("formData", JSON.stringify(newValue));
  },
  { deep: true }
);

watch(
  () => formData.value.description,
  (newDescription) => {
    if (newDescription.includes("OTHER")) {
      isDropdownOpen.value = false;
      setTimeout(() => {
        document.querySelector('input[placeholder="new Cultural Significance"]')?.focus();
      }, 0);
    }
  },
  { deep: true }
);
</script>

<style>
.min-h-screen {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(to bottom, white 50%, black 50%);
  overflow-y: auto; /* جعل الصفحة بأكملها قابلة للتمرير */
}

#form {
  width: 100%;
  max-width: 1200px;
  margin: auto;
  background-color: white;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 20px;
  /* تمت إزالة overflow-y: auto من هنا */
}

.grid {
  gap: 10px;
}

.mb-8 {
  margin-bottom: 1rem;
}

.relative {
  position: relative;
}

.button-container {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 2rem;
}

.dropdown-menu {
  max-height: 200px;
  overflow-y: auto;
}

.text-ellipsis {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.flex-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

/* تخصيص الـ scrollbar */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}

::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 10px;
  border: 2px solid #f1f1f1;
}

::-webkit-scrollbar-thumb:hover {
  background: #555;
}

.modal {
  max-height: 90vh;
  overflow-y: auto;
}

/* Animations */
.animate-fade-in-up {
  animation: fadeInUp 1s ease-out;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-slide-in {
  animation: slideIn 0.5s ease-out;
}

@keyframes slideIn {
  from {
    transform: translateY(-50px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.hover-effect:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.input-focus-effect:focus {
  animation: inputFocus 0.3s ease-out;
}

@keyframes inputFocus {
  from {
    transform: scale(1);
    box-shadow: 0 0 0 rgba(0, 0, 0, 0);
  }
  to {
    transform: scale(1.02);
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  }
}

.animate-pulse {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.04);
  }
  100% {
    transform: scale(1);
  }
}
</style>