<template>
 <div class="p-8 h-screen bg-[linear-gradient(to_bottom,_white_70%,_black_30%)] overflow-auto">
    <h1 class="text-2xl text-center font-bold mb-4  top-0 bg-white py-2 z-10">Risk Magnitude (RM) Calculation Based On ABC Method</h1>

    <table class="min-w-full border-collapse border border-gray-300 mb-6">
      <thead>
        <tr class="bg-gray-300">
          <th class="border border-gray-400 px-4 py-2"></th>
          <th v-for="category in hazardCategories" 
              :key="category.title" 
              :colspan="category?.items?.length || 0"
              class="border border-gray-400 px-4 py-2 text-center font-bold">
            {{ category.title }}
          </th>
        </tr>
        <tr class="bg-gray-200">
          <th class="border border-gray-400 px-4 py-2">Category</th>
          <th v-for="hazard in uniqueHazards" :key="hazard" class="border border-gray-400 px-4 py-2 text-center">
            {{ hazard }}
          </th>
        </tr>
        <tr class="bg-gray-100">
          <td class="border border-gray-400 px-4 py-2"></td>
          <td class="border border-gray-400 px-4 py-2 font-semibold text-center" :colspan="uniqueHazards.length">
            Risk Magnitude
          </td>
        </tr>
      </thead>

      <tbody>
        <tr v-for="title in uniqueTitles" :key="title" class="bg-white">
          <td class="border border-gray-400 px-4 py-2 font-semibold">{{ title }}</td>
          <td c v-for="hazard in uniqueHazards" :key="hazard" 
              class="border border-gray-400 px-4 py-2 text-black text-center" 
              :class="colorMatrix[title]?.[hazard] || 'bg-gray-300'">
            {{ riskMatrix[title]?.[hazard] || "N/A" }}
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Risk Level Legend as Table -->
<div class="risk-legend bg-white p-4 rounded-lg shadow-md max-w-2xl mx-auto mb-6 border border-gray-200 ">
  <h3 class="text-lg text-center font-semibold mb-3">Risk Magnitude Color Key:</h3>
  <table class="min-w-full border-collapse border border-gray-300">
    <thead>
      <tr class="bg-gray-100">
        <th class="border border-gray-400 px-4 py-2 text-left">Risk Level</th>
        <th class="border border-gray-400 px-4 py-2 text-center" colspan="6">Score Range</th>
        <th class="border border-gray-400 px-4 py-2 text-left">Color Code</th>
      </tr>
    </thead>
    <tbody>
      <tr class="bg-white">
  <td class="border border-gray-400 px-4 py-2 font-medium">EXTREMELY HIGH</td>
  <td class="border border-gray-400 px-4 py-2 text-center bg-red-500 text-black" colspan="2">15</td>
  <td class="border border-gray-400 px-4 py-2 text-center bg-red-500 text-black">14.5</td>
  <td class="border border-gray-400 px-4 py-2 text-center bg-red-500 text-black">14</td>
  <td class="border border-gray-400 px-4 py-2 text-center bg-red-500 text-black" colspan="2">13.5</td>
  <td class="border border-gray-400 px-4 py-2">
    <div class="flex items-center">
      <span class="w-5 h-5 rounded-full mr-2 bg-red-500"></span>
      <span>Red</span>
    </div>
  </td>
</tr>
      <tr class="bg-white">
        <td class="border border-gray-400 px-4 py-2 font-medium">VERY HIGH</td>
        <td class="border border-gray-400 px-4 py-2 text-center bg-orange-400" colspan="2">13</td>
        <td class="border border-gray-400 px-4 py-2 text-center bg-orange-400">12.5</td>
        <td class="border border-gray-400 px-4 py-2 text-center bg-orange-400">12</td>
        <td class="border border-gray-400 px-4 py-2 text-center bg-orange-400" colspan="2">11.5</td>
        <td class="border border-gray-400 px-4 py-2">
          <div class="flex items-center">
            <span class="w-5 h-5 rounded-full mr-2 bg-orange-400"></span>
            <span>Orange</span>
          </div>
        </td>
      </tr>
      <tr class="bg-white">
        <td class="border border-gray-400 px-4 py-2 font-medium">HIGH</td>
        <td class="border border-gray-400 px-4 py-2 text-center bg-[#FFFF00]" colspan="2">11</td>
        <td class="border border-gray-400 px-4 py-2 text-center bg-[#FFFF00]">10.5</td>
        <td class="border border-gray-400 px-4 py-2 text-center bg-[#FFFF00]">10</td>
        <td class="border border-gray-400 px-4 py-2 text-center bg-[#FFFF00]" colspan="2">9.5</td>
        <td class="border border-gray-400 px-4 py-2">
          <div class="flex items-center">
            <span class="w-5 h-5 rounded-full mr-2 bg-[#FFFF00]"></span>
            <span>Yellow</span>
          </div>
        </td>
      </tr>
      <tr class="bg-white">
        <td class="border border-gray-400 px-4 py-2 font-medium">MEDIUM</td>
        <td class="border border-gray-400 px-4 py-2 text-center bg-green-500" colspan="2">9</td>
        <td class="border border-gray-400 px-4 py-2 text-center bg-green-500">8.5</td>
        <td class="border border-gray-400 px-4 py-2 text-center bg-green-500">8</td>
        <td class="border border-gray-400 px-4 py-2 text-center bg-green-500" colspan="2">7.5</td>
        <td class="border border-gray-400 px-4 py-2">
          <div class="flex items-center">
            <span class="w-5 h-5 rounded-full mr-2 bg-green-500"></span>
            <span>Green</span>
          </div>
        </td>
      </tr>
      <tr class="bg-white">
        <td class="border border-gray-400 px-4 py-2 font-medium">LOW</td>
        <td class="border border-gray-400 px-4 py-2 text-center bg-blue-400">7</td>
        <td class="border border-gray-400 px-4 py-2 text-center bg-blue-400">6.5</td>
        <td class="border border-gray-400 px-4 py-2 text-center bg-blue-400">6</td>
        <td class="border border-gray-400 px-4 py-2 text-center bg-blue-400">5.5</td>
        <td class="border border-gray-400 px-4 py-2 text-center bg-blue-400">5</td>
        <td class="border border-gray-400 px-4 py-2 text-center bg-blue-400">4.5</td>
        <td class="border border-gray-400 px-4 py-2">
          <div class="flex items-center">
            <span class="w-5 h-5 rounded-full mr-2 bg-blue-400"></span>
            <span>Blue</span>
          </div>
        </td>
      </tr>
    </tbody>
  </table>
</div>
    <div class="button-container">
      <BlobButton @click="goBack" inverted padding="20px 30px">Previous</BlobButton>
      <BlobButton @click="goNext">Next</BlobButton>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import BlobButton from "../components/Button.vue";

const router = useRouter();
const uniqueTitles = ref([]);
const uniqueHazards = ref([]);
const riskMatrix = ref({});
const colorMatrix = ref({});
const hazardCategories = ref([]);

const getRiskLevelClass = (riskLevel) => {
  if (riskLevel === "N/A") return "bg-gray-300";
  
  switch (riskLevel) {
    case "EXTREMELY HIGH":
      return "bg-red-500";
    case "VERY HIGH":
      return "bg-orange-400";
    case "HIGH":
      return "bg-[#FFFF00]";
    case "MEDIUM":
      return "bg-[#22c55e]";
    case "LOW":
      return "bg-blue-400";
    default:
      return "bg-gray-300";
  }
};

defineProps({
  hideButtons: {
    type: Boolean,
    default: false,
  },
});

onMounted(() => {
  const storedData = JSON.parse(localStorage.getItem("categoryItems")) || [];
  hazardCategories.value = JSON.parse(localStorage.getItem("hazardCategories")) || [];

  uniqueTitles.value = [...new Set(storedData.map(item => item.title))];
  uniqueHazards.value = [...new Set(storedData.map(item => item.hazard))];

  riskMatrix.value = {};
  colorMatrix.value = {};

  uniqueTitles.value.forEach(title => {
    riskMatrix.value[title] = {};
    colorMatrix.value[title] = {};

    uniqueHazards.value.forEach(hazard => {
      const matchingItem = storedData.find(item => item.title === title && item.hazard === hazard);
      const rawTotal = matchingItem ? matchingItem.total : "N/A";

      if (!isNaN(rawTotal) && rawTotal.toString().includes(".")) {
        const parsedTotal = parseFloat(rawTotal);
        riskMatrix.value[title][hazard] = parsedTotal % 1 === 0 ? parsedTotal.toFixed(0) : parsedTotal;
      } else {
        riskMatrix.value[title][hazard] = rawTotal;
      }

      colorMatrix.value[title][hazard] = matchingItem ? matchingItem.totalClass : "bg-gray-300";
    });
  });

  console.log("Risk Matrix:", riskMatrix.value);
});

const goBack = () => {
  window.history.back()
};

const goNext = () => {
  const riskValues = [];
  
  uniqueTitles.value.forEach((title) => {
    uniqueHazards.value.forEach((hazard) => {
      const value = riskMatrix.value[title]?.[hazard] ?? "N/A";
      riskValues.push(value);
    });
  });

  localStorage.setItem("selectedHazards", JSON.stringify(hazardCategories.value));
  localStorage.setItem("riskValues", JSON.stringify(riskValues));
  localStorage.setItem("riskData", JSON.stringify(riskMatrix.value));
  localStorage.setItem("selectedTitles", JSON.stringify(uniqueTitles.value));

  if (riskValues.length === 0) {
    console.error("⚠️ لا توجد قيم للمخاطر، تأكد من أن البيانات تم تحميلها!");
    return;
  }

  router.push("/risk-chart");
};
</script>

<style scoped>
.risk-legend {
  background-color: rgba(255, 255, 255, 0.9);
}

.risk-legend table {
  margin-top: 0.5rem;
}

.risk-legend th {
  font-weight: 600;
  background-color: #f3f4f6;
}

.risk-legend td {
  vertical-align: middle;
}
</style>