<template>
  <div class="container mx-auto p-6">
    <h2 class="text-2xl font-bold text-center mb-6 animate-text bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
      Risk Management Strategies Table
    </h2>

    <!-- اختيار نوع التدابير -->
    <div class="mb-6 flex flex-wrap gap-4 justify-center">
      <div class="relative">
        <div 
          @click="toggleDropdown('category')" 
          class="flex items-center justify-between p-3 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-black transition duration-300"
        >
          <span class="text-gray-700">
            {{ selectedCategory.length > 0 ? selectedCategory.join(', ') : 'Select Category' }}
          </span>
          <svg 
            class="w-5 h-5 text-gray-500 transform transition-transform duration-300" 
            :class="{ 'rotate-180': isDropdownOpen.category }" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>

        <!-- Dropdown Options -->
        <div 
          v-if="isDropdownOpen.category" 
          class="absolute z-50 w-full mt-2 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto"
        >
          <div 
            v-for="category in ['Preventive', 'Interactive']" 
            :key="category" 
            @click.stop="toggleSelection('category', category)" 
            class="flex items-center p-3 hover:bg-gray-50 cursor-pointer transition duration-300"
          >
            <input 
              type="checkbox" 
              :checked="selectedCategory.includes(category)" 
              class="form-checkbox h-5 w-5 text-blue-500 rounded-md border-2 border-gray-300 focus:ring-blue-500"
              readonly
            />
            <span class="ml-3 text-gray-700">{{ category }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- اختيار نوع الإجراء -->
    <div v-if="selectedCategory.length" class="mb-6 flex flex-wrap gap-4 justify-center">
      <div class="relative">
        <div 
          @click="toggleDropdown('actions')" 
          class="flex items-center justify-between p-3 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-black transition duration-300"
        >
          <span class="text-gray-700">
            {{ selectedActions.length > 0 ? selectedActions.join(', ') : 'Select Actions' }}
          </span>
          <svg 
            class="w-5 h-5 text-gray-500 transform transition-transform duration-300" 
            :class="{ 'rotate-180': isDropdownOpen.actions }" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>

        <!-- Dropdown Options -->
        <div 
          v-if="isDropdownOpen.actions" 
          class="absolute z-50 w-full mt-2 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto"
        >
          <div 
            v-for="action in availableActions" 
            :key="action" 
            @click.stop="toggleSelection('actions', action)" 
            class="flex items-center p-3 hover:bg-gray-50 cursor-pointer transition duration-300"
          >
            <input 
              type="checkbox" 
              :checked="selectedActions.includes(action)" 
              class="form-checkbox h-5 w-5 text-blue-500 rounded-md border-2 border-gray-300 focus:ring-blue-500"
              readonly
            />
            <span class="ml-3 text-gray-700">{{ action }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- اختيار مستوى التدخل -->
    <div class="mb-6 flex flex-wrap gap-4 justify-center">
      <div class="relative">
        <div 
          @click="toggleDropdown('interventionLevels')" 
          class="flex items-center justify-between p-3 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-black transition duration-300"
        >
          <span class="text-gray-700">
            {{ selectedInterventionLevels.length > 0 ? selectedInterventionLevels.join(', ') : 'Select Intervention Levels' }}
          </span>
          <svg 
            class="w-5 h-5 text-gray-500 transform transition-transform duration-300" 
            :class="{ 'rotate-180': isDropdownOpen.interventionLevels }" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>

        <!-- Dropdown Options -->
        <div 
          v-if="isDropdownOpen.interventionLevels" 
          class="absolute z-50 w-full mt-2 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto"
        >
          <div 
            v-for="level in interventionLevels" 
            :key="level" 
            @click.stop="toggleSelection('interventionLevels', level)" 
            class="flex items-center p-3 hover:bg-gray-50 cursor-pointer transition duration-300"
          >
            <input 
              type="checkbox" 
              :checked="selectedInterventionLevels.includes(level)" 
              class="form-checkbox h-5 w-5 text-blue-500 rounded-md border-2 border-gray-300 focus:ring-blue-500"
              readonly
            />
            <span class="ml-3 text-gray-700">{{ level }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- عرض الجداول -->
    <div v-if="filteredStrategies.length">
      <div v-for="(strategies, hazard) in groupedStrategies" :key="hazard" class="mb-6">
        <h3 class="text-xl font-bold mb-4">{{ hazard }}</h3>
        <table class="w-full border-collapse border-2 border-black p-2 text-center mt-2">
          <thead>
            <tr class="bg-gray-100">
              <th rowspan="2" colspan="2" class="border-2 border-black p-2 text-center">
                Climate change stressors
              </th>
              <th :colspan="mainKeys.length" class="border-2 border-black p-2 text-center">
                Risk magnitude on the OUV
              </th>
              <th rowspan="2" class="border-2 border-black p-2 text-center">Stages of control</th>
              <th rowspan="2" class="border-2 border-black p-2 text-center">Time frame/ Time of intervention</th>
              <th rowspan="2" class="border-2 border-black p-2 text-center">Level of intervention</th>
              <th rowspan="2" class="border-2 border-black p-2 text-center">Treatment strategies</th>
            </tr>
            <tr class="border-2 border-black p-2 text-center">
              <th v-for="(mainKey, index) in mainKeys" :key="index" class="border-2 border-black p-2 text-center">
                {{ mainKey }}
              </th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="(item, rowIndex) in strategies" :key="rowIndex" class="border-b">
              <!-- دمج IPCC scenario مرة واحدة لكل hazard -->
              <th v-if="rowIndex === 0" :rowspan="strategies.length" class="border-2 border-black p-2 text-center">
                IPCC scenario 8.5
              </th>

              <!-- عرض اسم المخاطر المناخية مرة واحدة -->
              <td v-if="rowIndex === 0" :rowspan="strategies.length" class="text-xl font-semibold bg-gray-200 p-2">
                {{ hazard }}
              </td>

              <!-- دمج القيم داخل mainKeys لكل hazard -->
              <template v-if="rowIndex === 0">
                <td
                  v-for="(mainKey, keyIndex) in mainKeys"
                  :key="keyIndex"
                  :rowspan="strategies.length"
                  class="border-2 border-black p-2 text-center"
                  :style="{ backgroundColor: getBarColor(getNumericValue(hazard, mainKey)) }"
                >
                  {{ getValuesForNestedKey(hazard, mainKey) }}
                </td>
              </template>

              <!-- عرض باقي الأعمدة الخاصة بكل استراتيجية -->
              <td class="border-2 border-black p-2 text-center">{{ item.action }}</td>
              <td class="border-2 border-black p-2 text-center">{{ item.timeFrame }}</td>
              <td class="border-2 border-black p-2 text-center">{{ item.interventionLevel }}</td>
              <td class="border-2 border-black p-2 text-center">{{ item.strategy }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <p v-else class="text-center text-gray-500 mt-4">There are no strategies available based on the data specified.</p>

    <!-- زر التالي -->
    <div class="button-container flex justify-center gap-4 mt-6">
      <BlobButton @click="goBack" inverted padding="20px 30px">Back</BlobButton>
      <BlobButton @click="goToNextPage">Next</BlobButton>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch , onMounted } from 'vue';
import { useRouter } from 'vue-router';
import BlobButton from "../components/Button.vue";

const router = useRouter();

const selectedCategory = ref([]);
const selectedActions = ref([]);
const riskData = ref([]);
const flattenedRiskData = ref({});
const groupedValues = ref({});
const mainKeys = ref([]);
const interventionLevels = ref(["Whole Site","Specific building/elements","Specific elements", "Specific building", "Procedure establishment", "Policy establishment"]);
const selectedInterventionLevels = ref([]);

const isDropdownOpen = ref({
  category: false,
  actions: false,
  interventionLevels: false,
});

// Watch for changes in selectedCategory
watch(selectedCategory, (newCategories, oldCategories) => {
  // تحديد الإجراءات التي يجب إزالتها
  const removedCategories = oldCategories.filter(cat => !newCategories.includes(cat));

  // إزالة الإجراءات المرتبطة بالفئات التي تمت إزالتها
  if (removedCategories.includes("Preventive")) {
    selectedActions.value = selectedActions.value.filter(action => !["Detect", "Avoid", "Block"].includes(action));
  }
  if (removedCategories.includes("Interactive")) {
    selectedActions.value = selectedActions.value.filter(action => !["Respond", "Recover"].includes(action));
  }
}, { deep: true });

// computed property لتحديد الإجراءات المتاحة بناءً على الفئات المحددة
const availableActions = computed(() => {
  const actions = [];
  if (selectedCategory.value.includes("Preventive")) {
    actions.push("Detect", "Avoid", "Block");
  }
  if (selectedCategory.value.includes("Interactive")) {
    actions.push("Respond", "Recover");
  }
  return actions;
});

const toggleDropdown = (type) => {
  isDropdownOpen.value[type] = !isDropdownOpen.value[type];
};

const toggleSelection = (type, value) => {
  if (type === 'category') {
    if (selectedCategory.value.includes(value)) {
      selectedCategory.value = selectedCategory.value.filter(item => item !== value);
    } else {
      selectedCategory.value.push(value);
    }
  } else if (type === 'actions') {
    if (selectedActions.value.includes(value)) {
      selectedActions.value = selectedActions.value.filter(item => item !== value);
    } else {
      selectedActions.value.push(value);
    }
  } else if (type === 'interventionLevels') {
    if (selectedInterventionLevels.value.includes(value)) {
      selectedInterventionLevels.value = selectedInterventionLevels.value.filter(item => item !== value);
    } else {
      selectedInterventionLevels.value.push(value);
    }
  }
};

function flattenObject(obj, prefix = '') {
  Object.keys(obj).forEach(key => {
    const value = obj[key];
    const newKey = prefix ? `${prefix}.${key}` : key;
    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      flattenObject(value, newKey);
    } else {
      flattenedRiskData.value[newKey] = value;
    }
  });
}

function getMainKey(key) {
  const keys = key.split('.');
  return keys[0];
}

function getNestedKey(key) {
  const keys = key.split('.');
  return keys.length > 1 ? keys.slice(1).join(' > ') : '';
}

onMounted(() => {
  const storedRiskData = localStorage.getItem("riskData");

  if (storedRiskData) {
    riskData.value = JSON.parse(storedRiskData);
    flattenObject(riskData.value);

    groupedValues.value = {};
    const tempMainKeys = new Set();

    Object.keys(flattenedRiskData.value).forEach(key => {
      const nestedKey = getNestedKey(key);
      const value = flattenedRiskData.value[key];
      const mainKey = getMainKey(key);

      if (!groupedValues.value[nestedKey]) {
        groupedValues.value[nestedKey] = {};
      }
      if (!groupedValues.value[nestedKey][mainKey]) {
        groupedValues.value[nestedKey][mainKey] = [];
      }
      groupedValues.value[nestedKey][mainKey].push(value);

      tempMainKeys.add(mainKey);
    });

    mainKeys.value = Array.from(tempMainKeys).sort();

    Object.keys(groupedValues.value).forEach(nestedKey => {
      const sortedValues = {};
      Object.keys(groupedValues.value[nestedKey]).sort().forEach(mainKey => {
        sortedValues[mainKey] = groupedValues.value[nestedKey][mainKey];
      });
      groupedValues.value[nestedKey] = sortedValues;
    });

    console.log("groupedValues:", groupedValues.value);
  }
});

const getValuesForNestedKey = (nestedKey, mainKey) => {
  return groupedValues.value[nestedKey]?.[mainKey]?.join(', ') || '';
};

const getNumericValue = (nestedKey, mainKey) => {
  const value = getValuesForNestedKey(nestedKey, mainKey);
  return parseFloat(value.split(',')[0]);
};

const getBarColor = (value) => {
  if (value > 13 && value <= 15) return "rgb(255, 0, 0)"; // Pure red
  if (value > 11 && value <= 13) return "rgb(255, 165, 0)"; // Pure orange (no transparency)
if (value > 9 && value <= 11) return "rgb(255, 255, 0)"; // #ffff00 (100% pure yellow)
  if (value > 7 && value <= 9) return "rgb(34, 197, 94)";
  if (value >= 0 && value <= 7) return "rgba(96, 165, 250, 0.7)";
  return "rgba(209, 213, 219, 0.7)";
};

 const strategies = ref([

  {
    nestedKey: ["Mean Air Temperature"],
    action: "Avoid",
    timeFrame: "Before the risk occ",
    interventionLevel: "Specific building/elements",
    strategy: "Limit access to sensitive areas during extreme weather"
  },
  {
    nestedKey: ["Mean Air Temperature"],
    action: "Avoid",
    timeFrame: "Before the risk occ",
    interventionLevel: "Specific building/elements",
    strategy: "Conduct regular assessments of materials vulnerable to heat damage"
  },
  {
    nestedKey: ["Mean Air Temperature"],
    action: "Avoid",
    timeFrame: "Before the risk occ",
    interventionLevel: "Specific building/elements",
    strategy: "Limit the use of heat-absorbing materials in restoration projects"
  },
  {
    nestedKey: ["Mean Air Temperature"],
    action: "Avoid",
    timeFrame: "Before the risk occ",
    interventionLevel: "Specific building/elements",
    strategy: "Integrate moisture-resistant materials in restoration projects"
  },
  {
    nestedKey: ["Mean Air Temperature"],
    action: "Avoid",
    timeFrame: "Before the risk occ",
    interventionLevel: "Whole site",
    strategy: "Establish vegetation buffers to provide natural cooling and shade"
  },
  {
    nestedKey: ["Mean Air Temperature"],
    action: "Detect",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Whole site",
    strategy: "Use hygrometers to monitor humidity levels in sensitive areas."
  },
  {
    nestedKey: ["Mean Air Temperature"],
    action: "Detect",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Whole site",
    strategy: "Set up rain gauges to track precipitation levels"
  },
  {
    nestedKey: ["Mean Air Temperature"],
    action: "Detect",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Whole site",
    strategy: "Carry out an evaluation to determine the extent of damage and degradation resulting from climate change."
  },
  {
    nestedKey: ["Mean Air Temperature"],
    action: "Detect",
    timeFrame: "During the risk occ.",
    interventionLevel: "Whole site",
    strategy: "Restore and maintain traditional drainage systems to manage groundwater and reduce humidity impacts."
  },
  {
    nestedKey: ["Mean Air Temperature"],
    action: "Detect",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Specific building",
    strategy: "Install temperature sensors to monitor heat waves in key areas"
  },
  {
    nestedKey: ["Mean Air Temperature"],
    action: "Detect",
    timeFrame: "During the risk occ.",
    interventionLevel: "Specific building",
    strategy: "Use thermal imaging to detect structural weaknesses"
  },
  {
    nestedKey: ["Mean Air Temperature"],
    action: "Block",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Whole site",
    strategy: "Increase vegetation and green spaces to provide natural cooling"
  },
  {
    nestedKey: ["Mean Air Temperature"],
    action: "Block",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Whole site",
    strategy: "Use landscaping to create windbreaks and shade"
  },
  {
    nestedKey: ["Mean Air Temperature"],
    action: "Block",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Specific building",
    strategy: "Establish weather-resistant protective coverings for outdoor artifacts"
  },
  {
    nestedKey: ["Mean Air Temperature"],
    action: "Block",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Specific building",
    strategy: "Conduct regular maintenance on roofs and gutters to prevent leaks"
  },
  {
    nestedKey: ["Mean Air Temperature"],
    action: "Block",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Specific building",
    strategy: "Install dehumidifiers in sensitive indoor spaces"
  },
  {
    nestedKey: ["Mean Air Temperature"],
    action: "Block",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Specific building",
    strategy: "Implement dehumidification systems in critical indoor spaces"
  },
  {
    nestedKey: ["Mean Air Temperature"],
    action: "Respond",
    timeFrame: "During the risk occ.",
    interventionLevel: "Procedure establishment",
    strategy: "Encourage public education initiatives regarding how climate change affects historic places."
  },
  {
    nestedKey: ["Mean Air Temperature"],
    action: "Respond",
    timeFrame: "During the risk occ.",
    interventionLevel: "Specific building",
    strategy: "Use temporary barriers to protect vulnerable areas from humidity or heat"
  },
  {
    nestedKey: ["Mean Air Temperature"],
    action: "Respond",
    timeFrame: "During the risk occ.",
    interventionLevel: "Specific building",
    strategy: "Use thermal imaging to identify areas of heat damage or stress"
  },
  {
    nestedKey: ["Mean Air Temperature"],
    action: "Respond",
    timeFrame: "After the risk occ.",
    interventionLevel: "Specific elements",
    strategy: "Address and restore the affected damaged parts"
  },
  {
    nestedKey: ["Mean Air Temperature"],
    action: "Recover",
    timeFrame: "After the risk occ.",
    interventionLevel: "Procedure establishment",
    strategy: "Invest in moisture-resistant materials for repairs and restorations."
  },
  {
    nestedKey: ["Mean Air Temperature"],
    action: "Recover",
    timeFrame: "After the risk occ.",
    interventionLevel: "Procedure establishment",
    strategy: "Identify historic buildings' vulnerability to water, humidity, and heat damage by conducting regular assessments."
  },
  {
    nestedKey: ["Mean Air Temperature"],
    action: "Recover",
    timeFrame: "After the risk occ.",
    interventionLevel: "Procedure establishment",
    strategy: "Encourage local communities to participate in conservation initiatives by teaching them the value of conserving their cultural heritage and involving them in preventative measures."
  },
  {
    nestedKey: ["Mean Air Temperature"],
    action: "Recover",
    timeFrame: "After the risk occ.",
    interventionLevel: "Procedure establishment",
    strategy: "Install energy-efficient cooling systems when retrofitting historic buildings with better insulation and passive solar design."
  },
  {
    nestedKey: ["Extreme Heat"],
    action: "Avoid",
    timeFrame: "Before the risk occ",
    interventionLevel: "Specific building/elements",
    strategy: "Limit access to sensitive areas during extreme weather"
  },
  {
    nestedKey: ["Extreme Heat"],
    action: "Avoid",
    timeFrame: "Before the risk occ",
    interventionLevel: "Specific building/elements",
    strategy: "Conduct regular assessments of materials vulnerable to heat damage"
  },
  {
    nestedKey: ["Extreme Heat"],
    action: "Avoid",
    timeFrame: "Before the risk occ",
    interventionLevel: "Specific building/elements",
    strategy: "Limit the use of heat-absorbing materials in restoration projects"
  },
  {
    nestedKey: ["Extreme Heat"],
    action: "Avoid",
    timeFrame: "Before the risk occ",
    interventionLevel: "Specific building/elements",
    strategy: "Integrate moisture-resistant materials in restoration projects"
  },
  {
    nestedKey: ["Extreme Heat"],
    action: "Avoid",
    timeFrame: "Before the risk occ",
    interventionLevel: "Whole site",
    strategy: "Establish vegetation buffers to provide natural cooling and shade"
  },
  {
    nestedKey: ["Extreme Heat"],
    action: "Detect",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Whole site",
    strategy: "Use hygrometers to monitor humidity levels in sensitive areas."
  },
  {
    nestedKey: ["Extreme Heat"],
    action: "Detect",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Whole site",
    strategy: "Set up rain gauges to track precipitation levels"
  },
  {
    nestedKey: ["Extreme Heat"],
    action: "Detect",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Whole site",
    strategy: "Carry out an evaluation to determine the extent of damage and degradation resulting from climate change."
  },
  {
    nestedKey: ["Extreme Heat"],
    action: "Detect",
    timeFrame: "During the risk occ.",
    interventionLevel: "Whole site",
    strategy: "Restore and maintain traditional drainage systems to manage groundwater and reduce humidity impacts."
  },
  {
    nestedKey: ["Extreme Heat"],
    action: "Detect",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Specific building",
    strategy: "Install temperature sensors to monitor heat waves in key areas"
  },
  {
    nestedKey: ["Extreme Heat"],
    action: "Detect",
    timeFrame: "During the risk occ.",
    interventionLevel: "Specific building",
    strategy: "Use thermal imaging to detect structural weaknesses"
  },
  {
    nestedKey: ["Extreme Heat"],
    action: "Block",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Whole site",
    strategy: "Increase vegetation and green spaces to provide natural cooling"
  },
  {
    nestedKey: ["Extreme Heat"],
    action: "Block",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Whole site",
    strategy: "Use landscaping to create windbreaks and shade"
  },
  {
    nestedKey: ["Extreme Heat"],
    action: "Block",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Specific building",
    strategy: "Establish weather-resistant protective coverings for outdoor artifacts"
  },
  {
    nestedKey: ["Extreme Heat"],
    action: "Block",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Specific building",
    strategy: "Conduct regular maintenance on roofs and gutters to prevent leaks"
  },
  {
    nestedKey: ["Extreme Heat"],
    action: "Block",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Specific building",
    strategy: "Install dehumidifiers in sensitive indoor spaces"
  },
  {
    nestedKey: ["Extreme Heat"],
    action: "Block",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Specific building",
    strategy: "Implement dehumidification systems in critical indoor spaces"
  },
  {
    nestedKey: ["Extreme Heat"],
    action: "Respond",
    timeFrame: "During the risk occ.",
    interventionLevel: "Procedure establishment",
    strategy: "Encourage public education initiatives regarding how climate change affects historic places."
  },
  {
    nestedKey: ["Extreme Heat"],
    action: "Respond",
    timeFrame: "During the risk occ.",
    interventionLevel: "Specific building",
    strategy: "Use temporary barriers to protect vulnerable areas from humidity or heat"
  },
  {
    nestedKey: ["Extreme Heat"],
    action: "Respond",
    timeFrame: "During the risk occ.",
    interventionLevel: "Specific building",
    strategy: "Use thermal imaging to identify areas of heat damage or stress"
  },
  {
    nestedKey: ["Extreme Heat"],
    action: "Respond",
    timeFrame: "After the risk occ.",
    interventionLevel: "Specific elements",
    strategy: "Address and restore the affected damaged parts"
  },
  {
    nestedKey: ["Extreme Heat"],
    action: "Recover",
    timeFrame: "After the risk occ.",
    interventionLevel: "Procedure establishment",
    strategy: "Invest in moisture-resistant materials for repairs and restorations."
  },
  {
    nestedKey: ["Extreme Heat"],
    action: "Recover",
    timeFrame: "After the risk occ.",
    interventionLevel: "Procedure establishment",
    strategy: "Identify historic buildings' vulnerability to water, humidity, and heat damage by conducting regular assessments."
  },
  {
    nestedKey: ["Extreme Heat"],
    action: "Recover",
    timeFrame: "After the risk occ.",
    interventionLevel: "Procedure establishment",
    strategy: "Encourage local communities to participate in conservation initiatives by teaching them the value of conserving their cultural heritage and involving them in preventative measures."
  },
  {
    nestedKey: ["Extreme Heat"],
    action: "Recover",
    timeFrame: "After the risk occ.",
    interventionLevel: "Procedure establishment",
    strategy: "Install energy-efficient cooling systems when retrofitting historic buildings with better insulation and passive solar design."
  },
  {
    nestedKey: ["Relative Humidity"],
    action: "Avoid",
    timeFrame: "Before the risk occ",
    interventionLevel: "Specific building/elements",
    strategy: "Limit access to sensitive areas during extreme weather"
  },
  {
    nestedKey: ["Relative Humidity"],
    action: "Avoid",
    timeFrame: "Before the risk occ",
    interventionLevel: "Specific building/elements",
    strategy: "Conduct regular assessments of materials vulnerable to heat damage"
  },
  {
    nestedKey: ["Relative Humidity"],
    action: "Avoid",
    timeFrame: "Before the risk occ",
    interventionLevel: "Specific building/elements",
    strategy: "Limit the use of heat-absorbing materials in restoration projects"
  },
  {
    nestedKey: ["Relative Humidity"],
    action: "Avoid",
    timeFrame: "Before the risk occ",
    interventionLevel: "Specific building/elements",
    strategy: "Integrate moisture-resistant materials in restoration projects"
  },
  {
    nestedKey: ["Relative Humidity"],
    action: "Avoid",
    timeFrame: "Before the risk occ",
    interventionLevel: "Whole site",
    strategy: "Establish vegetation buffers to provide natural cooling and shade"
  },
  {
    nestedKey: ["Relative Humidity"],
    action: "Detect",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Whole site",
    strategy: "Use hygrometers to monitor humidity levels in sensitive areas."
  },
  {
    nestedKey: ["Relative Humidity"],
    action: "Detect",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Whole site",
    strategy: "Set up rain gauges to track precipitation levels"
  },
  {
    nestedKey: ["Relative Humidity"],
    action: "Detect",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Whole site",
    strategy: "Carry out an evaluation to determine the extent of damage and degradation resulting from climate change."
  },
  {
    nestedKey: ["Relative Humidity"],
    action: "Detect",
    timeFrame: "During the risk occ.",
    interventionLevel: "Whole site",
    strategy: "Restore and maintain traditional drainage systems to manage groundwater and reduce humidity impacts."
  },
  {
    nestedKey: ["Relative Humidity"],
    action: "Detect",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Specific building",
    strategy: "Install temperature sensors to monitor heat waves in key areas"
  },
  {
    nestedKey: ["Relative Humidity"],
    action: "Detect",
    timeFrame: "During the risk occ.",
    interventionLevel: "Specific building",
    strategy: "Use thermal imaging to detect structural weaknesses"
  },
  {
    nestedKey: ["Relative Humidity"],
    action: "Block",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Whole site",
    strategy: "Increase vegetation and green spaces to provide natural cooling"
  },
  {
    nestedKey: ["Relative Humidity"],
    action: "Block",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Whole site",
    strategy: "Use landscaping to create windbreaks and shade"
  },
  {
    nestedKey: ["Relative Humidity"],
    action: "Block",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Specific building",
    strategy: "Establish weather-resistant protective coverings for outdoor artifacts"
  },
  {
    nestedKey: ["Relative Humidity"],
    action: "Block",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Specific building",
    strategy: "Conduct regular maintenance on roofs and gutters to prevent leaks"
  },
  {
    nestedKey: ["Relative Humidity"],
    action: "Block",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Specific building",
    strategy: "Install dehumidifiers in sensitive indoor spaces"
  },
  {
    nestedKey: ["Relative Humidity"],
    action: "Block",
    timeFrame: "Before the risk occ.",
    interventionLevel: "Specific building",
    strategy: "Implement dehumidification systems in critical indoor spaces"
  },
  {
    nestedKey: ["Relative Humidity"],
    action: "Respond",
    timeFrame: "During the risk occ.",
    interventionLevel: "Procedure establishment",
    strategy: "Encourage public education initiatives regarding how climate change affects historic places."
  },
  {
    nestedKey: ["Relative Humidity"],
    action: "Respond",
    timeFrame: "During the risk occ.",
    interventionLevel: "Specific building",
    strategy: "Use temporary barriers to protect vulnerable areas from humidity or heat"
  },
  {
    nestedKey: ["Relative Humidity"],
    action: "Respond",
    timeFrame: "During the risk occ.",
    interventionLevel: "Specific building",
    strategy: "Use thermal imaging to identify areas of heat damage or stress"
  },
  {
    nestedKey: ["Relative Humidity"],
    action: "Respond",
    timeFrame: "After the risk occ.",
    interventionLevel: "Specific elements",
    strategy: "Address and restore the affected damaged parts"
  },
  {
    nestedKey: ["Relative Humidity"],
    action: "Recover",
    timeFrame: "After the risk occ.",
    interventionLevel: "Procedure establishment",
    strategy: "Invest in moisture-resistant materials for repairs and restorations."
  },
  {
    nestedKey: ["Relative Humidity"],
    action: "Recover",
    timeFrame: "After the risk occ.",
    interventionLevel: "Procedure establishment",
    strategy: "Identify historic buildings' vulnerability to water, humidity, and heat damage by conducting regular assessments."
  },
  {
    nestedKey: ["Relative Humidity"],
    action: "Recover",
    timeFrame: "After the risk occ.",
    interventionLevel: "Procedure establishment",
    strategy: "Encourage local communities to participate in conservation initiatives by teaching them the value of conserving their cultural heritage and involving them in preventative measures."
  },
  {
    nestedKey: ["Relative Humidity"],
    action: "Recover",
    timeFrame: "After the risk occ.",
    interventionLevel: "Procedure establishment",
    strategy: "Install energy-efficient cooling systems when retrofitting historic buildings with better insulation and passive solar design."
  },






  { nestedKey: ["Precipitation & Rainfall"], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Implement green infrastructure to manage storm water" },
  { nestedKey: ["Precipitation & Rainfall"], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Install rain gauges to monitor precipitation levels" },
  { nestedKey: ["Precipitation & Rainfall"], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Design landscaping to direct water away from foundations" },
  { nestedKey: ["Precipitation & Rainfall"], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Specific building", strategy: "Implement proper drainage systems around heritage structures" },
  { nestedKey: ["Precipitation & Rainfall"], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Specific building", strategy: "Conduct regular inspections and maintenance of roofs and gutters to prevent leaks" },
  { nestedKey: ["Precipitation & Rainfall"], action: "Detect", timeFrame: "During the risk occ.", interventionLevel: "Specific building", strategy: "Use leak detection systems in roofs and walls" },
  { nestedKey: ["Precipitation & Rainfall"], action: "Detect", timeFrame: "During the risk occ.", interventionLevel: "Specific building", strategy: "Conduct post-rain assessments to evaluate water damage" },
  { nestedKey: ["Precipitation & Rainfall"], action: "Detect", timeFrame: "During the risk occ.", interventionLevel: "Specific building", strategy: "Conduct regular visual inspections for signs of water damage" },
  { nestedKey: ["Precipitation & Rainfall"], action: "Detect", timeFrame: "During the risk occ.", interventionLevel: "Whole Site", strategy: "Implement a data collection system for rainfall patterns over time" },
  { nestedKey: ["Precipitation & Rainfall"], action: "Block", timeFrame: "Before the risk occ.", interventionLevel: "Whole Site", strategy: "Create drainage systems to divert water away" },
  { nestedKey: ["Precipitation & Rainfall"], action: "Block", timeFrame: "Before the risk occ.", interventionLevel: "Specific building", strategy: "Apply water-repellent coatings on exterior surfaces" },
  { nestedKey: ["Precipitation & Rainfall"], action: "Block", timeFrame: "Before the risk occ.", interventionLevel: "Specific elements", strategy: "Use protective covers for outdoor artifacts during heavy rain" },
  { nestedKey: ["Precipitation & Rainfall"], action: "Respond", timeFrame: "During the risk occ.", interventionLevel: "Procedure establishment", strategy: "Establish a fast response team to take prompt action to safeguard heritage sites during flooding incidents." },
  { nestedKey: ["Precipitation & Rainfall"], action: "Recover", timeFrame: "After the risk occ.", interventionLevel: "Whole Site", strategy: "Develop a recovery plan based on damage assessments" },
  { nestedKey: ["Precipitation & Rainfall"], action: "Recover", timeFrame: "After the risk occ.", interventionLevel: "Specific elements", strategy: "Clean and restore artifacts affected by water exposure" },
  { nestedKey: ["Precipitation & Rainfall"], action: "Recover", timeFrame: "After the risk occ.", interventionLevel: "Specific building", strategy: "Conduct immediate assessments of water damage after rainfall events" },

     
  { nestedKey: ["Fire Weather"], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Procedure establishment", strategy: "Launch awareness campaigns for local residents about fire prevention techniques and safe behaviours." },
  { nestedKey: ["Fire Weather"], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Policy establishment", strategy: "Establish zoning regulations that restrict the kinds of activities that are allowed in the area" },
  { nestedKey: ["Fire Weather"], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Specific building/elements", strategy: "Limit access to sensitive areas during extreme weather" },
  { nestedKey: ["Fire Weather"], action: "Detect", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Restrict the use of any fireworks, open flames near or in the site" },
  { nestedKey: ["Fire Weather"], action: "Detect", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Install advanced fire detection systems, including smoke detectors" },
  { nestedKey: ["Fire Weather"], action: "Block", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Develop a comprehensive management plan focused on site cleaning and maintenance for controlling and clearing the site from garbage and dry brush to maintaining healthy landscaping and reducing fire risk" },
  { nestedKey: ["Fire Weather"], action: "Block", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Implement firebreaks in surrounding vegetation" },
  { nestedKey: ["Fire Weather"], action: "Respond", timeFrame: "After the risk occ.", interventionLevel: "Procedure establishment", strategy: "To guarantee preparedness and familiarity with emergency procedures, conduct frequent fire drills for both locals and guests." },
  { nestedKey: ["Fire Weather"], action: "Respond", timeFrame: "During the risk occ.", interventionLevel: "Procedure establishment", strategy: "Establishing emergency response teams specifically for heritage sites through collaborating with local firefighting authorities" },
  { nestedKey: ["Fire Weather"], action: "Respond", timeFrame: "During the risk occ.", interventionLevel: "Procedure establishment", strategy: "Activate fire response plans, including evacuation protocols and establishing firebreaks." },
  { nestedKey: ["Fire Weather"], action: "Recover", timeFrame: "After the risk occ.", interventionLevel: "Procedure establishment", strategy: "After a fire incident, create a damage assessment and schedule restoration activities, in addition to involving the community in recovery activities." },

     
  { nestedKey: ["Sand & Dust storm"], action: "Avoid", timeFrame: "During the risk occ.", interventionLevel: "Policy establishment", strategy: "Reduce wind tunnel effects by establishing zoning regulations that restrict the height of construction projects close to the site" },
  { nestedKey: ["Sand & Dust storm"], action: "Avoid", timeFrame: "During the risk occ.", interventionLevel: "Procedure establishment", strategy: "Develop landscape plan that encourages windbreaks such as trees that would reduce wind speed and protect buildings from erosion and sand deposition." },
  { nestedKey: ["Sand & Dust storm"], action: "Detect", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Install weather monitoring systems to track the wind speed and sand concentrations" },
  { nestedKey: ["Sand & Dust storm"], action: "Detect", timeFrame: "Before the risk occ.", interventionLevel: "Procedure establishment", strategy: "Conduct regular assessments for buildings structural vulnerability to wind and dust" },
  { nestedKey: ["Sand & Dust storm"], action: "Respond", timeFrame: "During the risk occ.", interventionLevel: "Whole site", strategy: "Monitor weather forecasts and alerts to prepare for incoming storms" },
  { nestedKey: ["Sand & Dust storm"], action: "Recover", timeFrame: "After the risk occ.", interventionLevel: "Procedure establishment", strategy: "Clean and restore surfaces affected by sand and dust accumulation." },
  { nestedKey: ["Sand & Dust storm"], action: "Recover", timeFrame: "After the risk occ.", interventionLevel: "Procedure establishment", strategy: "Repair and reinforce structures that sustained damage from high winds, ensuring future resilience." },


 { nestedKey: ["Wind Speed"], action: "Avoid", timeFrame: "During the risk occ.", interventionLevel: "Policy establishment", strategy: "Reduce wind tunnel effects by establishing zoning regulations that restrict the height of construction projects close to the site" },
  { nestedKey: ["Wind Speed"], action: "Avoid", timeFrame: "During the risk occ.", interventionLevel: "Procedure establishment", strategy: "Develop landscape plan that encourages windbreaks such as trees that would reduce wind speed and protect buildings from erosion." },
  { nestedKey: ["Wind Speed"], action: "Detect", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Install weather monitoring systems to track the wind speed" },
  { nestedKey: ["Wind Speed"], action: "Detect", timeFrame: "Before the risk occ.", interventionLevel: "Procedure establishment", strategy: "Conduct regular assessments for buildings structural vulnerability to wind" },
  { nestedKey: ["Wind Speed"], action: "Respond", timeFrame: "During the risk occ.", interventionLevel: "Whole site", strategy: "Monitor weather forecasts and alerts to prepare for incoming storms" },
  { nestedKey: ["Wind Speed"], action: "Recover", timeFrame: "After the risk occ.", interventionLevel: "Procedure establishment", strategy: "Clean and restore surfaces affected by wind damage." },
  { nestedKey: ["Wind Speed"], action: "Recover", timeFrame: "After the risk occ.", interventionLevel: "Procedure establishment", strategy: "Repair and reinforce structures that sustained damage from high winds, ensuring future resilience." },





  { nestedKey: ["Air Pollution"], action: "Avoid", timeFrame: "During the risk occ.", interventionLevel: "Policy establishment", strategy: "Limit the construction of heavy highways near the site to reduce pollution sources." },
  { nestedKey: ["Air Pollution"], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Reduce carbon footprint through energy efficiency measures" },
  { nestedKey: ["Air Pollution"], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Limit vehicle access in sensitive zones" },
  { nestedKey: ["Air Pollution"], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Procedure establishment", strategy: "Provide alternative transportation options for visitors" },
  { nestedKey: ["Air Pollution"], action: "Block", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Establish vegetation buffers (e.g., trees and shrubs) around the site" },
  { nestedKey: ["Air Pollution"], action: "Block", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Install air quality monitors to detect and manage pollution levels" },
  { nestedKey: ["Air Pollution"], action: "Block", timeFrame: "Before the risk occ.", interventionLevel: "Procedure establishment", strategy: "Enforce strict emissions regulations for on-site operations" },
  { nestedKey: ["Air Pollution"], action: "Detect", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Install air quality monitoring network across the site to track pollutants such as Nitrogen and Sulphur Oxides and fine particles." },
  { nestedKey: ["Air Pollution"], action: "Detect", timeFrame: "During the risk occ.", interventionLevel: "Whole site", strategy: "Monitor air quality to assess pollution impacts" },
  { nestedKey: ["Air Pollution"], action: "Respond", timeFrame: "During the risk occ.", interventionLevel: "Whole site", strategy: "Deploy dust suppression measures in and around the site" },
  { nestedKey: ["Air Pollution"], action: "Recover", timeFrame: "After the risk occ.", interventionLevel: "Specific building/ elements", strategy: "Assess and clean artifacts and buildings impacted by pollutants, and implement ongoing air quality management." },

      
  { nestedKey: ["Solar Radiation On Surface"], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Implement landscaping strategies, such as planting trees, to provide shade without compromising heritage value" },
  { nestedKey: ["Solar Radiation On Surface"], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Conduct regular assessments of sun exposure impacts on building integrity and artifacts" },
  { nestedKey: ["Solar Radiation On Surface"], action: "Block", timeFrame: "Before the risk occ.", interventionLevel: "Specific building/ elements", strategy: "Use protective coatings on vulnerable surfaces" },
  { nestedKey: ["Solar Radiation On Surface"], action: "Detect", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Install solar radiation monitoring devices to measure the UV levels of radiation on the surfaces" },
  { nestedKey: ["Solar Radiation On Surface"], action: "Detect", timeFrame: "During the risk occ.", interventionLevel: "Whole site", strategy: "Use soil moisture sensors to track ground conditions" },
  { nestedKey: ["Solar Radiation On Surface"], action: "Recover", timeFrame: "After the risk occ.", interventionLevel: "Procedure establishment", strategy: "Restore materials affected by UV damage and implement protective measures for the future." },

     
  { nestedKey: ["Changes In Soil Chemistry"], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Encourage sustainable farming practices nearby" },
  { nestedKey: ["Changes In Soil Chemistry"], action: "Detect", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Install a soil monitoring program that can detect any alteration in the soil compositions and pH levels in the area to identify changes over time (soil analysis)" },
  { nestedKey: ["Changes In Soil Chemistry"], action: "Detect", timeFrame: "During the risk occ.", interventionLevel: "Specific building", strategy: "Monitor soil moisture levels around foundations" },
  { nestedKey: ["Changes In Soil Chemistry"], action: "Detect", timeFrame: "During the risk occ.", interventionLevel: "Procedure establishment", strategy: "Conduct regular inspections for buildings to identify any signs of soil erosion, settlements or any other soil changes indications." },
  { nestedKey: ["Changes In Soil Chemistry"], action: "Block", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Enhance the existing drainage systems to avoid waterlogging and reduce chemicals penetration into the soil." },
  { nestedKey: ["Changes In Soil Chemistry"], action: "Block", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Control invasive species that threaten site integrity through regular site monitoring, providing mechanical control such as hand pulling, cutting, excavations to remove root systems, chemical control if required and regular maintenance to prevent reestablishment" },
  { nestedKey: ["Changes In Soil Chemistry"], action: "Respond", timeFrame: "During the risk occ.", interventionLevel: "Whole site", strategy: "Artificial drying through soil injection." },


{ nestedKey: ["Coastal Erosion"], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Policy establishment", strategy: "Implement land-use planning to restrict development." },
{ nestedKey: ["Coastal Erosion"], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Establish conservation easements to protect surroundings." },
{ nestedKey: ["Coastal Erosion"], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Designate protected zones around vulnerable sites." },
{ nestedKey: ["Coastal Erosion"], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Policy establishment", strategy: "Enforce stricter zoning laws to control land use." },
{ nestedKey: ["Coastal Erosion"], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Specific building", strategy: "Install physical barriers to prevent flooding." },
{ nestedKey: ["Coastal Erosion"], action: "Block", timeFrame: "Before the risk occ.", interventionLevel: "Specific building", strategy: "Avoid construction in high-risk areas." },
{ nestedKey: ["Coastal Erosion"], action: "Block", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Create drainage systems to divert water away." },
{ nestedKey: ["Coastal Erosion"], action: "Block", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Establish buffer zones with vegetation." },
{ nestedKey: ["Coastal Erosion"], action: "Block", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Implement erosion control measures like Grass Planting, Cover Crops , Mulching ,Terracing and Windbreaks." },
{ nestedKey: ["Coastal Erosion"], action: "Block", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Incorporate bio engineering solutions for slope stability such as inserting cutting directly into the soil to stabilize slopes, soil reinforcements with plants to help anchor the soil, using hybrid engineering solutions like green retaining walls and implementing water management and drainage techniques to manage runoff and reduce erosion. " },
{ nestedKey: ["Coastal Erosion"], action: "Respond", timeFrame: "During the risk occ.", interventionLevel: "Whole site", strategy: "Activate coastal protection measures, including sand replenishment and restoration of natural barriers.." },
{ nestedKey: ["Coastal Erosion"], action: "Respond", timeFrame: "During the risk occ.", interventionLevel: "Whole site", strategy: "Implement temporary flood barriers and establish early warning systems for potential flooding." },

{ nestedKey: "Solar Radiation On Surface", action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Implement landscaping strategies, such as planting trees, to provide shade without compromising heritage value." },
{ nestedKey: "Solar Radiation On Surface", action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Conduct regular assessments of sun exposure impacts on building integrity and artifacts" },
{ nestedKey: "Solar Radiation On Surface", action: "Block", timeFrame: "Before the risk occ.", interventionLevel: "Specific building/elements", strategy: "Use protective coatings on vulnerable surfaces." },
{ nestedKey: "Solar Radiation On Surface", action: "Detect", timeFrame: "Before the risk occ.", interventionLevel: "Whole site", strategy: "Install  solar  radiation  monitoring  devices  to  measure  the  UV  levels  of  radiation  on  the surfaces." },
{ nestedKey: "Solar Radiation On Surface", action: "Detect", timeFrame: "During the risk occ.", interventionLevel: "Whole site", strategy: "Use soil moisture sensors to track ground conditions." },
{ nestedKey: "Solar Radiation On Surface", action: "Recover", timeFrame: "After the risk occ.", interventionLevel: "Procedure establishment", strategy: "Restore materials affected by UV damage and implement protective measures for the future." },


  { nestedKey: ["Relative Sea Level Rise", ], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Policy establishment", strategy: "Implement land-use planning to restrict development" },
  { nestedKey: ["Relative Sea Level Rise", ], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Whole Site", strategy: "Establish conservation easements to protect surroundings" },
  { nestedKey: ["Relative Sea Level Rise", ], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Whole Site", strategy: "Designate protected zones around vulnerable sites" },
  { nestedKey: ["Relative Sea Level Rise", ], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Policy establishment", strategy: "Enforce stricter zoning laws to control land use" },
  { nestedKey: ["Relative Sea Level Rise", ], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Specific building", strategy: "Avoid construction in high-risk areas" },
  { nestedKey: ["Relative Sea Level Rise", ], action: "Block", timeFrame: "Before the risk occ.", interventionLevel: "Specific building", strategy: "Install physical barriers to prevent flooding" },
  { nestedKey: ["Relative Sea Level Rise", ], action: "Block", timeFrame: "Before the risk occ.", interventionLevel: "Whole Site", strategy: "Create drainage systems to divert water away" },
  { nestedKey: ["Relative Sea Level Rise", ], action: "Block", timeFrame: "Before the risk occ.", interventionLevel: "Whole Site", strategy: "Establish buffer zones with vegetation" },
  { nestedKey: ["Relative Sea Level Rise", ], action: "Block", timeFrame: "Before the risk occ.", interventionLevel: "Whole Site", strategy: "Implement erosion control measures like Grass Planting, Cover Crops, Mulching, Terracing, and Windbreaks." },
  { nestedKey: ["Relative Sea Level Rise", ], action: "Block", timeFrame: "Before the risk occ.", interventionLevel: "Whole Site", strategy: "Incorporate bioengineering solutions for slope stability such as inserting cuttings directly into the soil to stabilize slopes, soil reinforcements with plants to help anchor the soil, using hybrid engineering solutions like green retaining walls, and implementing water management and drainage techniques to manage runoff and reduce erosion." },
  { nestedKey: ["Relative Sea Level Rise", ], action: "Respond", timeFrame: "During the risk occ.", interventionLevel: "Whole Site", strategy: "Activate coastal protection measures, including sand replenishment and restoration of natural barriers." },
  { nestedKey: ["Relative Sea Level Rise", ], action: "Respond", timeFrame: "During the risk occ.", interventionLevel: "Whole Site", strategy: "Implement temporary flood barriers and establish early warning systems for potential flooding." },



 { nestedKey: [], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Whole Site", strategy: "Conduct comprehensive environmental impact assessments", appliesToAll: true },
  { nestedKey: [], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Whole Site", strategy: "Promote sustainable tourism to limit visitor impact", appliesToAll: true },
  { nestedKey: [], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Specific building", strategy: "Use heritage impact assessments for new projects", appliesToAll: true },
  { nestedKey: [], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Procedure establishment", strategy: "Create educational campaigns about the importance of heritage", appliesToAll: true },
  { nestedKey: [], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Procedure establishment", strategy: "Implement community-based conservation programs", appliesToAll: true },
  { nestedKey: [], action: "Avoid", timeFrame: "Before the risk occ.", interventionLevel: "Specific building", strategy: "Conduct historical research to inform preservation", appliesToAll: true },

  // استراتيجيات Block
  { nestedKey: [], action: "Block", timeFrame: "Before the risk occ.", interventionLevel: "Specific building", strategy: "Use climate-resilient materials in restorations", appliesToAll: true },

  // استراتيجيات Detect
  { nestedKey: [], action: "Detect", timeFrame: "During the risk occ.", interventionLevel: "Specific building", strategy: "Conduct periodic structural health assessments", appliesToAll: true },
  { nestedKey: [], action: "Detect", timeFrame: "During the risk occ.", interventionLevel: "Specific building", strategy: "Implement visual inspections regularly", appliesToAll: true },
  { nestedKey: [], action: "Detect", timeFrame: "During the risk occ.", interventionLevel: "Whole Site", strategy: "Establish a reporting system for damage observation using mobile apps, GIS mapping systems or online forms to allow reports submission with photos and description.", appliesToAll: true },
  { nestedKey: [], action: "Detect", timeFrame: "During the risk occ.", interventionLevel: "Whole Site", strategy: "Conduct vulnerability drills with response teams to ensure preparedness and assess responses.", appliesToAll: true },

  // استراتيجيات Respond
  { nestedKey: [], action: "Respond", timeFrame: "During the risk occ.", interventionLevel: "Whole Site", strategy: "Activate emergency response plans during disasters", appliesToAll: true },
  { nestedKey: [], action: "Respond", timeFrame: "During the risk occ.", interventionLevel: "Procedure establishment", strategy: "Establish communication protocols for stakeholders through having a prepared identified stakeholders that includes response teams, management, and field workers.", appliesToAll: true },
  { nestedKey: [], action: "Respond", timeFrame: "During the risk occ.", interventionLevel: "Procedure establishment", strategy: "Establish a quick field communication method as group messaging apps and ensure transparency between stakeholders through shared platforms that have the regular reports updates.", appliesToAll: true },
  { nestedKey: [], action: "Respond", timeFrame: "During the risk occ.", interventionLevel: "Whole Site", strategy: "Conduct post-disaster assessments to inform recovery", appliesToAll: true },

    ]); 

const filteredStrategies = computed(() => {
  return strategies.value.filter(strategy => {
    const nestedKeyMatch = 
      strategy.nestedKey.includes("All") ||
      strategy.appliesToAll ||
      (Array.isArray(strategy.nestedKey)
        ? strategy.nestedKey.some(nestedKey => Object.keys(groupedValues.value).includes(nestedKey))
        : Object.keys(groupedValues.value).includes(strategy.nestedKey));

    const actionMatch = selectedActions.value.includes(strategy.action);

    const interventionLevelMatch = 
      selectedInterventionLevels.value.length === 0 || 
      selectedInterventionLevels.value.includes(strategy.interventionLevel);

    return nestedKeyMatch && actionMatch && interventionLevelMatch;
  });
});

const groupedStrategies = computed(() => {
  const grouped = filteredStrategies.value.reduce((acc, strategy) => {
    if (strategy.appliesToAll) {
      Object.keys(groupedValues.value).forEach(nestedKey => {
        if (!acc[nestedKey]) {
          acc[nestedKey] = [];
        }
        acc[nestedKey].push(strategy);
      });
    } else {
      const nestedKeys = Array.isArray(strategy.nestedKey) ? strategy.nestedKey : [strategy.nestedKey];
      nestedKeys.forEach(nestedKey => {
        if (!acc[nestedKey]) {
          acc[nestedKey] = [];
        }
        acc[nestedKey].push(strategy);
      });
    }
    return acc;
  }, {});

  return grouped;
});

const goBack = () => {
  localStorage.removeItem("mainKeys");
  localStorage.removeItem("groupedValues");
  window.history.back()
};

const goToNextPage = () => {
  const dataToSend = {
    groupedStrategies: groupedStrategies.value,
    mainKeys: mainKeys.value,
    groupedValues: groupedValues.value,
  };

  const dataJson = JSON.stringify(dataToSend);

  router.push({
    path: '/final',
    query: { data: dataJson },
  });
};
</script>

<style scoped>
.form-checkbox {
  accent-color: #3b82f6;
}
</style>