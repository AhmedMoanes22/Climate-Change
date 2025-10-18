<template>
  <div class="risk-assessment-page p-2 h-screen overflow-auto bg-white">
    <!-- Header for normal view -->
    <h1 class="text-2xl font-bold text-center mb-6 top-0 bg-white py-4 z-10">
      Rate the Severity of Climate Change Impact on Selected Heritage OUVs (1-5)
    </h1>
       <div class="bg-gray-50 p-4 md:p-6 rounded-lg shadow-inner mb-8 border border-gray-200 mx-auto max-w-fit">
      <h2 class="text-lg font-semibold text-gray-800 mb-4 text-center">
        Climate impacts and Impact Severity key based on (Pedersoli et al., 2016)
      </h2>
      <table class="severity-key-table w-full border-collapse text-sm">
        <thead>
          <tr class="bg-gray-200">
            <th class="px-3 py-2 md:px-4 md:py-2 text-left font-semibold uppercase">Code</th>
            <th class="px-3 py-2 md:px-4 md:py-2 text-left font-semibold uppercase">Value</th>
            <th class="px-3 py-2 md:px-4 md:py-2 text-left font-semibold uppercase">Impact Severity</th>
          </tr>
        </thead>
        <tbody>
          <tr class="border-t border-gray-200">
            <td class="px-3 py-2 md:px-4 md:py-2 font-medium bg-red-500">Catastrophic</td>
            <td
              class="px-3 py-2 md:px-4 md:py-2 text-center font-bold text-black rounded shadow-sm"
            >5</td>
            <td class="px-3 py-2 md:px-4 md:py-2">~100% Total or almost total loss of value of each affected item</td>
          </tr>
          <tr class="border-t border-gray-200">
            <td class="px-3 py-2 md:px-4 md:py-2 font-medium bg-orange-500">Major</td>
            <td
              class="px-3 py-2 md:px-4 md:py-2 text-center font-bold text-black rounded shadow-sm"
            >4</td>
            <td class="px-3 py-2 md:px-4 md:py-2">~30% Large loss of value of each affected item</td>
          </tr>
          <tr class="border-t border-gray-200">
            <td class="px-3 py-2 md:px-4 md:py-2 font-medium" style="background-color: #FFFF00;">Moderate</td>
            <td
              class="px-3 py-2 md:px-4 md:py-2 text-center font-bold text-black rounded shadow-sm"
            >3</td>
            <td class="px-3 py-2 md:px-4 md:py-2">~10% Small loss of value of each affected item</td>
          </tr>
          <tr class="border-t border-gray-200">
            <td class="px-3 py-2 md:px-4 md:py-2 font-medium bg-green-500">Minor</td>
            <td
              class="px-3 py-2 md:px-4 md:py-2 text-center font-bold text-black rounded shadow-sm"
            >2</td>
            <td class="px-3 py-2 md:px-4 md:py-2">~3% Tiny loss of value of each affected item</td>
          </tr>
          <tr class="border-t border-gray-200">
            <td class="px-3 py-2 md:px-4 md:py-2 font-medium bg-blue-500">Insignificant</td>
            <td
              class="px-3 py-2 md:px-4 md:py-2 text-center font-bold rounded shadow-sm"
            >1</td>
            <td class="px-3 py-2 md:px-4 md:py-2">~1% Trace loss of value of each affected item</td>
          </tr>
        </tbody>
      </table>
    </div>
    <!-- Header for print view (hidden by default) -->
    <h1 class="print-header hidden">
      Significance/Severity Impact Report
    </h1>
    
    <div class="table-container mx-auto w-fit max-w-full overflow-x-auto px-4">
      <table v-if="isReady" class="risk-assessment-table min-w-fit border-collapse border-4 border-black mx-auto">
        <thead>
          <tr class="bg-gray-200">
            <th colspan="2" rowspan="3" class="border-2 border-black p-2 text-center min-w-[200px]">Category</th>
            <th v-for="category in hazardCategories" 
                :key="category.title" 
                :colspan="category?.items?.length || 0" 
                class="border-2 border-black p-2 bg-gray-200 text-center">
              {{ category.title }}
            </th>
          </tr>
          <tr class="bg-gray-200">
            <th v-for="hazard in hazards" 
                :key="hazard" 
                class="border-2 border-black p-2 bg-gray-200 min-w-[150px] text-center">
              {{ hazard }}
            </th>
          </tr>
          <tr>
            <td v-for="n in hazards.length" 
                :key="n" 
                class="border-2 border-black p-2 bg-gray-200 font-semibold text-center min-w-[150px]">
              Impact
            </td>
          </tr>
        </thead>
        <tbody>
          <template v-if="values && values.length > 0">
            <template v-for="(category, catIndex) in values" :key="catIndex">
              <tr v-for="(item, itemIndex) in category.items" :key="itemIndex">
                <td v-if="itemIndex === 0" 
                    :rowspan="category.items.length" 
                    class="border-2 border-black p-2 font-bold bg-gray-100 min-w-[200px] text-center">
                  {{ category.title }}
                </td>
                <td class="border-2 border-black p-2 bg-gray-200 font-semibold min-w-[200px] text-center">
                  {{ item }}
                </td>
                <td v-for="(hazard, colIndex) in hazards" 
                    :key="colIndex" 
                    class="border-2 border-black p-2 text-center min-w-[150px]"
                    :class="getColorClass(getTableValue(catIndex, itemIndex, colIndex))">
                  <div class="selected-value">
                    ( {{ getTableValue(catIndex, itemIndex, colIndex) }} ) {{ getRatingDescription(getTableValue(catIndex, itemIndex, colIndex)) }}
                  </div>
                  
                  <select 
                    :value="getTableValue(catIndex, itemIndex, colIndex)"
                    @change="updateTableValue(catIndex, itemIndex, colIndex, $event)"
                    class="w-full p-1 text-center border rounded-md no-print"
                    :class="getColorClass(getTableValue(catIndex, itemIndex, colIndex))">
                    <option v-for="num in [1, 2, 3, 4, 5]" :key="num" :value="num">
                      {{ getRatingDescription(num) }} ({{ num }})
                    </option>
                  </select>
                </td>
              </tr>
              <tr class="bg-gray-100 font-bold">
                <td colspan="2" class="border-2 border-black p-2 bg-gray-200 text-center">Mean Rating</td>
                <td v-for="(hazard, colIndex) in hazards" 
                    :key="colIndex" 
                    class="border-2 border-black p-2 bg-gray-200 text-center">
                  {{ calculateCategoryAverage(catIndex, colIndex) }}
                </td>
              </tr>
            </template>
          </template>
          <template v-else>
            <tr>
              <td colspan="100%" class="text-center p-4">No data available</td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>
    <div class="button-container fixed bottom-0 left-0 right-0 py-4 shadow-lg bg-white">
      <div class="container mx-auto px-4">
        <div class="flex justify-center gap-4">
          <BlobButton @click="goBack" inverted padding="20px 30px">Previous</BlobButton>
          <BlobButton @click="printTable" class="group">
            <span class="flex items-center gap-2">
              Print Table
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 transition-transform duration-200 group-hover:scale-110">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5zm-3 0h.008v.008H15V10.5z"/>
              </svg>
            </span>
          </BlobButton>
          <BlobButton @click="saveAndNext">Next</BlobButton>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed, nextTick } from "vue";
import { useRouter } from "vue-router";
import BlobButton from "../components/Button.vue";

const router = useRouter();
const hazardCategories = ref([]);
const hazards = ref([]);
const values = ref([]);
const tableData = ref([]);
const isReady = ref(false);

// Rating descriptions for each level
const getRatingDescription = (rating) => {
  const descriptions = {
    1: "Insignificant",
    2: "Minor",
    3: "Moderate",
    4: "Major", 
    5: "Catastrophic"
  };
  return descriptions[rating] || "";
};

onMounted(async () => {
  await initializeApp();
});

const initializeApp = async () => {
  try {
    await loadHazardCategories();
    await loadValues();
    hazards.value = extractHazards();
    await initializeTableData();
    isReady.value = true;
    await nextTick();
    saveAllData();
  } catch (error) {
    console.error("Error initializing app:", error);
    alert("An error occurred while loading data. Please try again.");
  }
};

const loadHazardCategories = async () => {
  try {
    const data = localStorage.getItem("selectedHazards");
    hazardCategories.value = data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error loading hazard categories:", error);
    hazardCategories.value = [];
  }
};

const loadValues = async () => {
  try {
    const data = localStorage.getItem("selectedValues");
    values.value = data ? JSON.parse(data).map(c => ({
      title: c.title,
      items: c.items || []
    })) : [];
  } catch (error) {
    console.error("Error loading values:", error);
    values.value = [];
  }
};

const extractHazards = () => {
  return hazardCategories.value.flatMap(c => c.items || []);
};

const initializeTableData = async () => {
  try {
    const storedData = localStorage.getItem("tableData");
    if (storedData) {
      tableData.value = JSON.parse(storedData);
      ensureDataStructure();
    } else {
      createEmptyTableData();
    }
  } catch (error) {
    console.error("Error initializing table data:", error);
    createEmptyTableData();
  }
};

const createEmptyTableData = () => {
  tableData.value = values.value.map(c => 
    c.items.map(() => Array(hazards.value.length).fill(1))
  );
};

const ensureDataStructure = () => {
  if (!values.value.length) return;
  
  if (tableData.value.length !== values.value.length) {
    createEmptyTableData();
    return;
  }
  
  for (let i = 0; i < values.value.length; i++) {
    if (!tableData.value[i]) {
      tableData.value[i] = values.value[i].items.map(() => Array(hazards.value.length).fill(1));
      continue;
    }
    
    if (tableData.value[i].length !== values.value[i].items.length) {
      tableData.value[i] = values.value[i].items.map(() => Array(hazards.value.length).fill(1));
      continue;
    }
    
    for (let j = 0; j < values.value[i].items.length; j++) {
      if (!tableData.value[i][j] || tableData.value[i][j].length !== hazards.value.length) {
        tableData.value[i][j] = Array(hazards.value.length).fill(1);
      }
    }
  }
};

const getTableValue = (catIndex, itemIndex, colIndex) => {
  return tableData.value[catIndex]?.[itemIndex]?.[colIndex] ?? 1;
};

const updateTableValue = (catIndex, itemIndex, colIndex, event) => {
  const value = parseInt(event.target.value);
  if (!tableData.value[catIndex]) tableData.value[catIndex] = [];
  if (!tableData.value[catIndex][itemIndex]) {
    tableData.value[catIndex][itemIndex] = Array(hazards.value.length).fill(1);
  }
  tableData.value[catIndex][itemIndex][colIndex] = value;
  saveTableData();
};

const printTable = () => {
  window.print();
};

const calculateCategoryAverage = (catIndex, colIndex) => {
  let sum = 0;
  let count = 0;
  
  tableData.value[catIndex]?.forEach(row => {
    const val = row[colIndex];
    if (typeof val === 'number' && !isNaN(val) && val > 0) {
      sum += val;
      count++;
    }
  });

  return count > 0 ? (sum / count).toFixed(2) : "0.00";
};

const getColorClass = (value) => {
  const colors = {
    1: "bg-blue-500",
    2: "bg-green-500",
    3: "bg-[#FFFF00]",
    4: "bg-orange-500",
    5: "bg-red-500",
  };
  return colors[value] || "bg-white";
};

const saveTableData = () => {
  localStorage.setItem("tableData", JSON.stringify(tableData.value));
};

const saveAllData = () => {
  localStorage.setItem("hazardCategories", JSON.stringify(hazardCategories.value));
  localStorage.setItem("selectedHazards", JSON.stringify(hazardCategories.value));
  localStorage.setItem("selectedValues", JSON.stringify(values.value));
  localStorage.setItem("hazards", JSON.stringify(hazards.value));
  saveTableData();
};

const goBack = () => {
  saveAllData();
  window.history.back().then(() => window.location.reload());
};

const saveAndNext = () => {
  saveAllData();
  
  const categoryAverages = hazards.value.map((hazard, hIdx) => 
    values.value.map((cat, cIdx) => ({
      hazard,
      category: cat.title,
      hazardCategory: hazardCategories.value.find(c => c.items?.includes(hazard))?.title || "",
      average: parseFloat(calculateCategoryAverage(cIdx, hIdx))
    }))
  ).flat();
  
  localStorage.setItem("categoryAverages", JSON.stringify(categoryAverages));
  router.push("/priority-level").then(() => window.location.reload());
};
</script>

<style scoped>
.risk-assessment-page {
  scroll-behavior: smooth;
  isolation: isolate;
}

.table-container {
  display: flex;
  justify-content: center;
  width: 100%;
}

.risk-assessment-table {
  margin: 0 auto;
}

.button-container {
  margin-top: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 1rem;
}

.selected-value {
  display: none;
}



@media print {
  @page {
    size: auto;
    margin: 5mm;
  }
  
  body, .risk-assessment-page {
    height: auto !important;
    overflow: visible !important;
    width: 100% !important;
    margin: 0 !important;
    padding: 0 !important;
  }
  
  /* Hide normal header */
  .text-2xl {
    display: none !important;
  }
  
  /* Show print header */
  .print-header {
    display: block !important;
    text-align: center;
    font-size: 24px;
    font-weight: bold;
    margin-bottom: 20px;
    padding-bottom: 10px;
    border-bottom: 2px solid #000;
  }
  
  .table-container {
    display: block;
    width: 100%;
    margin: 0 auto;
    padding: 0;
  }
  
  .risk-assessment-table {
    width: 95% !important;
    margin: 0 auto !important;
    min-width: 95% !important;
    table-layout: auto !important;
    font-size: 8px !important;
  }

  .button-container {
    display: none !important;
  }

  .risk-assessment-table th,
  .risk-assessment-table td {
    border: 1px solid #000 !important;
    padding: 2px !important;
    font-size: 8px !important;
    print-color-adjust: exact;
    -webkit-print-color-adjust: exact;
    line-height: 1.1 !important;
  }

  .no-print, select {
    display: none !important;
  }

  .selected-value {
    display: block !important;
    font-weight: bold;
    font-size: 8px !important;
  }

  tr {
    page-break-inside: avoid;
  }

  th, td {
    min-width: auto !important;
    max-width: none !important;
    width: auto !important;
  }
}

.risk-assessment-table th,
.risk-assessment-table td {
  min-width: 150px;
  max-width: 250px;
  word-break: break-word;
  white-space: normal;
  padding: 8px !important;
}

.bg-gray-100 {
  background-color: #f7fafc !important;
}

.bg-gray-200 {
  background-color: #edf2f7 !important;
}

@media screen and (max-width: 768px) {
  .risk-assessment-table {
    font-size: 12px;
  }
  
  .risk-assessment-table th,
  .risk-assessment-table td {
    padding: 4px !important;
  }
}
</style>
