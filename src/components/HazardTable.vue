<template>
  <div class="p-8 h-screen bg-[linear-gradient(to_bottom,_white_50%,_black_50%)] overflow-y-auto">
    <div class="max-w-5xl mx-auto bg-white rounded-lg shadow-xl p-8 animate-fade-in min-h-[calc(100vh-4rem)]">
      <h1 class="text-2xl font-bold text-gray-800 mb-8 text-center animate-pulse">
        Rate the Probability of Climate Change Stressor Occurrence (1-5):
      </h1>
<!-- Static Reference Table - Exact from tables.docx with Correct Color Palette -->
<div class="bg-gray-50 p-6 rounded-lg shadow-inner mb-8 border border-gray-200 mx-auto max-w-fit">
  <h2 class="text-lg font-semibold text-gray-800 mb-4 text-center">
    Colour key for probability of occurrence based on (Pedersoli et al., 2016)
  </h2>
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-gray-200">
        <th class="px-4 py-2 text-left font-semibold uppercase">Code</th>
        <th class="px-4 py-2 text-left font-semibold uppercase">Value</th>
        <th class="px-4 py-2 text-left font-semibold uppercase">Probability of occurrence</th>
      </tr>
    </thead>
    <tbody>
      <tr class="border-t border-gray-200">
        <td class="px-4 py-2 font-medium bg-red-500" >Certainly occurring</td>
        <td 
          class="px-4 py-2 text-center font-bold text-black rounded shadow-sm"
         
        >5</td>
        <td class="px-4 py-2"> 1 year</td>
      </tr>
      <tr class="border-t border-gray-200">
        <td class="px-4 py-2 font-medium bg-orange-500"  >Likely to Occur</td>
        <td 
          class="px-4 py-2 text-center font-bold text-black rounded shadow-sm"
         
        >4</td>
        <td class="px-4 py-2"> 10 years</td>
      </tr>
      <tr class="border-t border-gray-200" >
        <td class="px-4 py-2 font-medium" style="background-color: #FFFF00;">Unlikely to Occur</td>
        <td 
          class="px-4 py-2 text-center font-bold text-black rounded shadow-sm"
          
        >3</td>
        <td class="px-4 py-2"> 100 years</td>
      </tr>
      <tr class="border-t border-gray-200">
        <td class="px-4 py-2 font-medium bg-green-400" >Rare to Occur</td>
        <td 
          class="px-4 py-2 text-center font-bold text-black rounded shadow-sm"
          
        >2</td>
        <td class="px-4 py-2"> 1000 years</td>
      </tr>
      <tr class="border-t border-gray-200">
        <td class="px-4 py-2 font-medium bg-blue-400" >Extremely Rare to Occur</td>
        <td 
          class="px-4 py-2 text-center font-bold  rounded shadow-sm"
          
        >1</td>
        <td class="px-4 py-2"> 10000 years</td>
      </tr>
    </tbody>
  </table>
</div>
      <table class="w-full border-collapse">
        <thead>
          <tr class="bg-black text-white ">
            <th class="px-6 py-4 text-left text-sm font-semibold uppercase">Category</th>
            <th class="px-6 py-4 text-left text-sm font-semibold uppercase">Hazard</th>
            <th class="px-6 py-4 text-left text-sm font-semibold uppercase">Probability</th>
          </tr>
        </thead>
        <tbody>
          <tr 
            v-for="(hazard, index) in selectedHazards" 
            :key="index" 
            class="border-t border-gray-200 hover:bg-gray-50 transition duration-150 ease-in-out"
          >
            <td class="px-6 py-4 font-semibold text-gray-700">{{ hazard.category }}</td>
            <td class="px-6 py-4 font-semibold text-gray-700">{{ hazard.name }}</td>
            <td class="px-6 py-4">
              <select
                v-model="propValues[hazard.name]"
                @change="saveData"
                :class="getPropColor(propValues[hazard.name])"
                class="p-2 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-black transition duration-150 ease-in-out"
              >
                <option class="text-center" v-for="n in 5" :key="n" :value="n">
                  {{ getProbabilityDescription(n) }} ({{ n }})
                </option>
              </select>
            </td>
          </tr>
        </tbody>
      </table>

      <div class="button-container mt-8">
        <BlobButton @click="goBack" inverted padding="20px 30px">Previous</BlobButton>
        <BlobButton @click="goNext">Next</BlobButton>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import BlobButton from "../components/Button.vue";
const router = useRouter();

const selectedHazards = ref(
  JSON.parse(localStorage.getItem("selectedHazards"))?.flatMap(cat => 
    cat.items.map(item => ({ category: cat.title, name: item }))
   ) || []
);

const propValues = ref({});

const getProbabilityDescription = (value) => {
  const descriptions = {
    1: "Extremely Rare To Occur",
    2: "Rare To Occur",
    3: "Unlikely To Occur",
    4: "Likely To Occur",
    5: "Certainly Occurring"
  };
  return descriptions[value] || "";
};

const saveData = () => {
  const currentValues = {};
  selectedHazards.value.forEach(hazard => {
    if (propValues.value[hazard.name]) {
      currentValues[hazard.name] = propValues.value[hazard.name];
    }
  });
  localStorage.setItem("propValues", JSON.stringify(currentValues));
};

const loadData = () => {
  propValues.value = {};
  selectedHazards.value.forEach(hazard => {
    const storedValue = JSON.parse(localStorage.getItem("propValues"))?.[hazard.name] || 1;
    propValues.value[hazard.name] = storedValue;
  });
};

const getPropColor = (value) => {
  const colors = {
    1: "bg-blue-400",
    2: "bg-green-400",
    3: "bg-[#FFFF00]",
    4: "bg-orange-500",
    5: "bg-red-500"
  };
  return colors[value] || "bg-white";
};

onMounted(loadData);

const goBack = () => {
   window.history.back()
   localStorage.removeItem("tableData");
   localStorage.removeItem("categoryAverages");
};

const goNext = () => {
  saveData();
  router.push("/hazard-chart");
};
</script>

<style scoped>
/* أنماط الطباعة */
@media print {
  body, .bg-white {
    background: white !important;
    color: black !important;
  }
  
  .text-white {
    color: black !important;
  }
  
  .bg-black {
    background-color: black !important;
    color: white !important;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  
  .button-container {
    display: none !important;
  }
  
  table {
    width: 100%;
    border-collapse: collapse;
    page-break-inside: auto;
  }
  
  th, td {
    border: 1px solid #ddd;
    padding: 8px;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  
  th {
    background-color: #f2f2f2 !important;
  }
  
  /* ألوان الخلفية للطباعة */
  .bg-blue-400 {
    background-color: #60a5fa !important;
  }
  
  .bg-green-400 {
    background-color: #4ade80 !important;
  }
  
  .bg-yellow-400 {
    background-color: #facc15 !important;
  }
  
  .bg-orange-500 {
    background-color: #f97316 !important;
  }
  
  .bg-red-500 {
    background-color: #ef4444 !important;
  }
  
  /* ترويسة وتذييل الصفحة */
  @page {
    size: A4 landscape;
    margin: 1cm;
    
    
    
    @bottom-right {
      content: "Page " counter(page) " of " counter(pages);
      font-size: 10pt;
    }
  }
}

/* تحسينات عامة */
.animate-fade-in {
  animation: fadeIn 0.5s ease-in;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.animate-pulse {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% { opacity: 1; }
  50% { opacity: 0.8; }
  100% { opacity: 1; }
}
</style>