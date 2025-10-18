<template>
  <div class="p-2 print-table">
    <!-- القسم العلوي: الفورم -->
    <div class="min-h-screen p-8 font-poppins print:break-after-page print-page-break">
      <div class="container mx-auto bg-white p-8 rounded-lg shadow-2xl animate-fade-in-up print:p-12 print:text-lg">
        <h1 class="text-4xl font-bold text-gray-800 mb-8 text-center animate-pulse drop-shadow-lg print:text-5xl">
          Risk Identification
        </h1>

        <!-- Custom Error Message -->
        <div v-if="showError" class="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg animate-slide-in print:p-6 print:text-xl" style="z-index: 500;">
          {{ errorMessage }}
        </div>

        <!-- Site Classification -->
        <div class="mb-8 print:mb-12" style="z-index: 10;">
          <label class="block text-gray-700 font-semibold mb-2 print:text-2xl">Site Classification</label>
          <select
            v-model="formData.siteClassification"
            class="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-gray-500 focus:ring-2 focus:ring-gray-200 transition duration-300 bg-white shadow-sm hover:shadow-md hover-effect print:p-4 print:text-xl"
            disabled
          >
            <option value="" disabled selected>Choose a classification</option>
            <option value="whole-site">Whole Site</option>
            <option value="specific-building">Specific Building</option>
            <option value="specific-element">Specific/Single Element</option>
          </select>
        </div>

        <!-- Monument Type Dropdown -->
        <div class="mb-8 print:mb-12" style="z-index: 10;">
          <label class="block text-gray-700 font-semibold mb-2 print:text-2xl">Monument Type</label>
          <select
            v-model="formData.monumentType"
            class="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-gray-500 focus:ring-2 focus:ring-gray-200 transition duration-300 bg-white shadow-sm hover:shadow-md hover-effect print:p-4 print:text-xl"
            disabled
          >
            <option value="" disabled selected>Select a type</option>
            <option value="historic">Historic</option>
            <option value="religious">Religious</option>
            <option value="cultural">Cultural</option>
          </select>
        </div>

        <!-- Name Input -->
        <div class="relative mb-8 print:mb-12" style="z-index: 10;">
          <label class="block text-gray-700 font-semibold mb-2 print:text-2xl">Site Name</label>
          <input
            v-model="formData.name"
            type="text"
            id="floating_outlined"
            class="block px-3 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border-2 border-gray-300 appearance-none focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-gray-500 peer transition duration-300 shadow-sm hover:shadow-md input-focus-effect print:p-4 print:text-xl"
            placeholder=" "
            disabled
          />
        </div>

        <!-- Address Input -->
        <div class="relative mb-8 print:mb-12" style="z-index: 10;">
          <label class="block text-gray-700 font-semibold mb-2 print:text-2xl">Address</label>
          <input
            v-model="formData.address"
            type="text"
            id="floating_outlined_address"
            class="block px-3 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border-2 border-gray-300 appearance-none focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-gray-500 peer transition duration-300 shadow-sm hover:shadow-md input-focus-effect print:p-4 print:text-xl"
            placeholder=" "
            disabled
          />
        </div>

        <!-- Year Built Input -->
        <div class="relative mb-8 print:mb-12" style="z-index: 10;">
          <label class="block text-gray-700 font-semibold mb-2 print:text-2xl"> Year Built (Optional)</label>
          <input
            v-model="formData.yearBuilt"
            type="text"
            id="floating_outlined_year"
            class="block px-3 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border-2 border-gray-300 appearance-none focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-gray-500 peer transition duration-300 shadow-sm hover:shadow-md input-focus-effect print:p-4 print:text-xl"
            placeholder=" "
            disabled
          />
        </div>

        <!-- Description of Cultural Significance -->
        <div class="relative mb-8 print:mb-12" style="z-index: 10;">
          <label class="block text-gray-700 font-bold mb-2 print:text-2xl">Description of Cultural Significance</label>
          <textarea
            v-model="formData.description"
            id="floating_outlined_description"
            class="block px-3 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border-2 border-gray-300 appearance-none focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-gray-500 peer transition duration-300 shadow-sm hover:shadow-md input-focus-effect print:p-4 print:text-xl"
            placeholder=" "
            rows="4"
            disabled
          ></textarea>
        </div>
      </div>
    </div>

    <!-- القسم السفلي: الجداول والمخططات -->
    <div class="mt-8 bg-white p-8 rounded-lg shadow-2xl print-page-break">
      <!-- عنوان الصفحة -->
      <h1 class="text-2xl font-bold text-center mb-6">Rate the Severity of Climate Change Impact on Selected Heritage OUVs (1-5)</h1>
      
      <!-- الجدول المعدل -->
      <table class="w-full border-collapse border-4 border-black">
        <thead>
          <tr class="bg-gray-200">
            <th colspan="2" rowspan="3" class="border-2 border-black p-2 text-center">Category</th>
            <th v-for="category in hazardCategories" :key="category.title" :colspan="category?.items?.length || 0" class="border-2 border-black p-2 bg-gray-200">
              {{ category.title }}
            </th>
          </tr>
          <tr class="bg-gray-200">
            <th v-for="hazard in hazards" :key="hazard" class="border-2 border-black p-2 bg-gray-200">
              {{ hazard }}
            </th>
          </tr>
          <tr>
            <td v-for="n in hazards.length" :key="n" class="border-2 border-black p-2 bg-gray-200 font-semibold text-center">Impact</td>
          </tr>
        </thead>
        <tbody>
          <template v-if="values && values.length > 0">
            <template v-for="(category, catIndex) in values" :key="catIndex">
              <tr v-for="(item, itemIndex) in category.items" :key="itemIndex">
                <td v-if="itemIndex === 0" :rowspan="category.items.length" class="border-2 border-black p-2 font-bold bg-gray-100">
                  {{ category.title }}
                </td>
                <td class="border-2 border-black p-2 bg-gray-200 font-semibold">{{ item }}</td>
                <td 
                  v-for="(hazard, colIndex) in hazards" 
                  :key="colIndex" 
                  class="border-2 border-black p-2 text-center"
                  :class="getColorClass(tableData[catIndex]?.[itemIndex]?.[colIndex])"
                >
                  <div class="selected-value">
                    ({{ tableData[catIndex][itemIndex][colIndex] }}) {{ getRatingDescription(tableData[catIndex][itemIndex][colIndex]) }}
                  </div>
                </td>
              </tr>
              <tr class="bg-gray-100 font-bold">
                <td colspan="2" class="border-2 border-black p-2 bg-gray-200 text-center">Mean Rating</td>
                <td v-for="(col, colIndex) in hazards" :key="colIndex" class="border-2 border-black p-2 bg-gray-200 text-center">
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

      <!-- المخطط البياني الأول (Risk Magnitude Chart) -->
      <div class="mt-8 bg-white p-6 rounded-xl shadow-lg print-page-break print:mb-12">
        <h2 class="text-2xl font-bold text-center mb-6 print:hidden">Risk Magnitude Chart</h2>
        <div 
          ref="chartContainer1" 
          class="chart-container bg-white p-6 rounded-xl h-[42rem] flex justify-center items-center print:p-0 print:shadow-none print:h-full print:w-full"
        >
          <svg ref="chartSvg1" class="w-full h-full print:w-full print:h-full"></svg>
        </div>
      </div>

      <!-- المخطط البياني الثاني المعدل (Climate Change Stressors Chart) -->
      <div class="mt-8 bg-white p-6 rounded-xl shadow-lg print-page-break print:mb-12 print:break-after-avoid" style="page-break-inside: avoid;">
        <div class="print-header">
          <h2 class="text-2xl font-bold text-center mb-6 print-title print:hidden">Climate Change Stressors Chart</h2>
        </div>
        <div class="print-header-spacer"></div>
        <div class="relative w-full print-chart-container" :style="{ height: `${Math.min(chartHeight, 600)}px` }">
          <canvas ref="chartCanvas2" class="print-chart"></canvas>
        </div>
      </div>

      <!-- جدول Final Risk Management Strategies -->
      <div class="mt-8 bg-white p-6 rounded-xl shadow-lg print-page-break print:mb-12">
        <h2 class="text-2xl font-bold text-center mb-6 print:hidden">Final Risk Management Strategies</h2>
        <div v-if="groupedStrategies && Object.keys(groupedStrategies).length" class="overflow-x-auto">
         <table class="w-full border-collapse border-2 border-black">
  <thead>
    <tr class="bg-gray-100">
      <th rowspan="2" colspan="2" class="border-2 border-black p-2 text-center w-1/6">
        Climate change stressors
      </th>
      <th :colspan="mainKeys.length" class="border-2 border-black p-2 text-center w-1/3"> <!-- تم تقليل العرض هنا -->
        Risk magnitude on the OUV
      </th>
      <th rowspan="2" class="border-2 border-black p-2 text-center w-1/12">Stages of control</th> <!-- تم تقليل العرض هنا -->
      <th rowspan="2" class="border-2 border-black p-2 text-center w-1/12">Time frame/ Time of intervention</th> <!-- تم تقليل العرض هنا -->
      <th rowspan="2" class="border-2 border-black p-2 text-center w-1/12">Level of intervention</th> <!-- تم تقليل العرض هنا -->
      <th rowspan="2" class="border-2 border-black p-2 text-center w-1/4">Treatment strategies</th> <!-- تم زيادة العرض هنا -->
    </tr>
    <tr class="border-2 border-black p-2 text-center">
      <th v-for="(mainKey, index) in mainKeys" :key="index" class="border-2 border-black p-2 text-center w-1/12"> <!-- تم تقليل العرض هنا -->
        {{ mainKey }}
      </th>
    </tr>
  </thead>
  <tbody>
    <template v-for="(strategies, hazard) in groupedStrategies" :key="hazard">
      <tr v-for="(item, rowIndex) in strategies" :key="rowIndex" class="border-b">
        <th v-if="rowIndex === 0" :rowspan="strategies.length" class="border-2 border-black p-2 text-center">
          IPCC scenario 8.5
        </th>
        <td v-if="rowIndex === 0" :rowspan="strategies.length" class="text-xl font-semibold bg-gray-200 p-2">
          {{ hazard }}
        </td>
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
        <td class="border-2 border-black p-2 text-center">{{ item.action }}</td>
        <td class="border-2 border-black p-2 text-center">{{ item.timeFrame }}</td>
        <td class="border-2 border-black p-2 text-center">{{ item.interventionLevel }}</td>
        <td class="border-2 border-black p-2 text-center">{{ item.strategy }}</td>
      </tr>
    </template>
  </tbody>
</table>
        </div>
        <p v-else class="text-center text-gray-500 mt-4">No strategies available.</p>
      </div>
    </div>

    <!-- أزرار التحكم -->
    <div class="button-container">
      <BlobButton @click="handlePrint" class="group">
        <span class="flex items-center gap-2">
          Print Table
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="w-5 h-5 transition-transform duration-200 group-hover:scale-110"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5zm-3 0h.008v.008H15V10.5z"
            />
          </svg>
        </span>
      </BlobButton>
      <BlobButton @click="goBack" class="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition duration-300">
        Go Back
      </BlobButton>
      <BlobButton @click="done" class="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition duration-300">
       done
      </BlobButton>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch, computed } from "vue";
import { useRouter } from "vue-router";
import { Chart, registerables } from "chart.js";
import * as d3 from "d3";
import BlobButton from "../components/Button.vue";
import { useRiskStore } from '../stores/riskStore';

Chart.register(...registerables);

const router = useRouter();
const riskStore = useRiskStore();
const hazardCategories = ref([]);
const hazards = ref([]);
const values = ref([]);
const tableData = ref([]);
const groupedStrategies = ref({});
const mainKeys = ref([]);
const groupedValues = ref({});
const chartCanvas2 = ref(null);
const chartSvg1 = ref(null);
const chartContainer1 = ref(null);
let chartInstance2 = null;

const formData = ref({
  monumentType: "",
  name: "",
  yearBuilt: "",
  description: "",
  siteClassification: "",
  location: null,
  address: "",
});

const showExitModal = ref(false);
const showError = ref(false);
const errorMessage = ref("");

// حساب ارتفاع المخطط البياني الثاني
const hazardsCount = computed(() => {
  const storedValues = JSON.parse(localStorage.getItem("propValues")) || {};
  return Object.keys(storedValues).length;
});

const chartHeight = computed(() => {
  const baseHeight = Math.max(hazardsCount.value * 70, 450);
  return window.matchMedia('print').matches ? baseHeight * 1.5 : baseHeight;
});

const chartWidth = computed(() => {
  return window.matchMedia('print').matches ? 1100 : 900;
});

// حفظ البيانات في localStorage
const saveDataToLocalStorage = () => {
  localStorage.setItem("formData", JSON.stringify(formData.value));
  localStorage.setItem("selectedHazards", JSON.stringify(hazardCategories.value));
  localStorage.setItem("selectedValues", JSON.stringify(values.value));
  localStorage.setItem("tableData", JSON.stringify(tableData.value));
  localStorage.setItem("groupedStrategies", JSON.stringify(groupedStrategies.value));
  localStorage.setItem("mainKeys", JSON.stringify(mainKeys.value));
  localStorage.setItem("groupedValues", JSON.stringify(groupedValues.value));
};

// استرجاع البيانات من localStorage
const loadDataFromLocalStorage = () => {
  const savedFormData = JSON.parse(localStorage.getItem("formData")) || {};
  formData.value = { ...formData.value, ...savedFormData };

  hazardCategories.value = JSON.parse(localStorage.getItem("selectedHazards")) || [];
  const storedValues = JSON.parse(localStorage.getItem("selectedValues")) || [];

  values.value = storedValues.map(category => ({
    title: category.title,
    items: category.items || []
  }));

  hazards.value = hazardCategories.value.flatMap(category => category.items || []);
  tableData.value = JSON.parse(localStorage.getItem("tableData")) || [];

  groupedStrategies.value = JSON.parse(localStorage.getItem("groupedStrategies")) || {};
  mainKeys.value = JSON.parse(localStorage.getItem("mainKeys")) || [];
  groupedValues.value = JSON.parse(localStorage.getItem("groupedValues")) || {};
};

const getBarColor = (value) => {
  if (value > 13 && value <= 15) return "#f43f5e";
  if (value > 11 && value <= 13) return "#fb923c";
  if (value > 9 && value <= 11) return "#FFFF00";
  if (value > 7 && value <= 9) return "#22c55e";
  if (value >= 0 && value <= 7) return "#60a5fa";
  return "#d1d5db";
};

const getColor = (value) => {
  const colors = [
    "#A5B4C8", "#3B82F6", "#10B981", 
    "#FCD34D", "#F97316", "#EF4444"
  ];
  return colors[value] || colors[0];
};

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

const renderRiskMagnitudeChart = () => {
  const riskData = JSON.parse(localStorage.getItem("riskData")) || {};
  const titles = Object.keys(riskData);
  const hazards = [...new Set(Object.values(riskData).flatMap(obj => Object.keys(obj)))];
  
  const groupedData = titles.map(title => {
    return {
      title,
      values: hazards.map(hazard => ({
        hazard,
        value: riskData[title][hazard] || 0
      }))
    };
  });

  d3.select(chartSvg1.value).selectAll("*").remove();

  const container = chartContainer1.value;
  const svg = d3.select(chartSvg1.value);
  
  const isPrinting = window.matchMedia('print').matches;
  
  const margin = isPrinting 
    ? { top: 100, right: 40, bottom: 120, left: 80 }
    : { top: 100, right: 30, bottom: 150, left: 60 };
  
  const width = isPrinting ? 1200 : container.clientWidth - margin.left - margin.right;
  const height = isPrinting ? 700 : container.clientHeight - margin.top - margin.bottom;

  const svgWidth = width + margin.left + margin.right;
  const svgHeight = height + margin.top + margin.bottom;

  const chart = svg
    .attr("width", svgWidth)
    .attr("height", svgHeight)
    .attr("viewBox", `0 0 ${svgWidth} ${svgHeight}`)
    .attr("preserveAspectRatio", "xMidYMid meet")
    .style("shape-rendering", "geometricPrecision")
    .style("text-rendering", "optimizeLegibility")
    .append("g")
    .attr("transform", `translate(${margin.left},${margin.top})`);

  const x0 = d3.scaleBand()
    .domain(titles)
    .range([0, width])
    .padding(isPrinting ? 0.1 : 0.2);

  const x1 = d3.scaleBand()
    .domain(hazards)
    .range([0, x0.bandwidth()])
    .padding(isPrinting ? 0.05 : 0.1);

  const y = d3.scaleLinear()
    .domain([0, 15])
    .range([height, 0]);

  chart.append("g")
    .attr("class", "axis-x")
    .attr("transform", `translate(0,${height})`)
    .call(d3.axisBottom(x0))
    .selectAll("text")
    .style("text-anchor", "middle")
    .attr("dy", "1em")
    .style("font-size", isPrinting ? "16px" : "12px")
    .style("font-weight", "normal");

  chart.append("g")
    .attr("class", "axis-y")
    .call(d3.axisLeft(y).ticks(15))
    .selectAll("text")
    .style("font-size", isPrinting ? "16px" : "12px")
    .style("font-weight", "normal");

  chart.append("text")
    .attr("transform", "rotate(-90)")
    .attr("y", 0 - margin.left)
    .attr("x", 0 - (height / 2))
    .attr("dy", "1em")
    .style("text-anchor", "middle")
    .text("Risk Magnitude")
    .style("font-size", isPrinting ? "18px" : "14px")
    .style("font-weight", "normal");

  const titleGroups = chart.selectAll(".title-group")
    .data(groupedData)
    .enter().append("g")
    .attr("class", "title-group")
    .attr("transform", d => `translate(${x0(d.title)},0)`);

  const bars = titleGroups.selectAll("rect")
    .data(d => d.values)
    .enter().append("g");

  bars.append("rect")
    .attr("x", d => x1(d.hazard))
    .attr("y", d => y(d.value))
    .attr("width", x1.bandwidth())
    .attr("height", d => height - y(d.value))
    .attr("fill", d => getBarColor(d.value))
    .attr("rx", 3)
    .attr("ry", 3)
    .on("mouseover", function() {
      d3.select(this).attr("opacity", 0.8);
    })
    .on("mouseout", function() {
      d3.select(this).attr("opacity", 1);
    });

  bars.append("text")
    .attr("x", d => x1(d.hazard) + x1.bandwidth() / 2)
    .attr("y", -20)
    .attr("text-anchor", "middle")
    .attr("fill", "#111827")
    .style("font-size", isPrinting ? "16px" : "12px")
    .style("font-weight", "normal")
    .style("font-family", "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif")
    .style("text-shadow", isPrinting ? "2px 2px 3px white" : "1px 1px 1px white")
    .attr("transform", d => `rotate(-90, ${x1(d.hazard) + x1.bandwidth() / 2}, -20)`)
    .text(d => d.hazard)
    .classed("hazard-label", true);

  bars.append("text")
    .attr("x", d => x1(d.hazard) + x1.bandwidth() / 2)
    .attr("y", d => y(d.value) + 20)
    .attr("text-anchor", "middle")
    .attr("fill", "white")
    .style("font-size", isPrinting ? "16px" : "12px")
    .style("font-weight", "bold")
    .style("text-shadow", "1px 1px 1px black")
    .text(d => d.value);

  const legend = svg.append("g")
    .attr("class", "legend")
    .attr("transform", `translate(${margin.left},${height + margin.top + 60})`);

  const riskLevels = [
    { level: "Extreme (13-15)", color: "#f43f5e" },
    { level: "Very High (11-12)", color: "#fb923c" },
    { level: "High (9-10)", color:"#FFFF00" },
    { level: "Moderate (7-8)", color: "#22c55e" },
    { level: "Low (0-6)", color: "#60a5fa" }
  ];

  const legendItems = legend.selectAll(".legend-item")
    .data(riskLevels)
    .enter().append("g")
    .attr("class", "legend-item")
    .attr("transform", (d, i) => `translate(${(i * 200)}, 0)`);

  legendItems.append("rect")
    .attr("width", isPrinting ? 20 : 20)
    .attr("height", isPrinting ? 20 : 20)
    .attr("fill", d => d.color)
    .attr("rx", 3)
    .attr("ry", 3);

  legendItems.append("text")
    .attr("x", isPrinting ? 25 : 25)
    .attr("y", isPrinting ? 15 : 15)
    .text(d => d.level)
    .style("font-size", isPrinting ? "16px" : "14px")
    .style("font-weight", "normal")
    .style("text-anchor", "start");
};

const renderClimateStressorsChart = () => {
  const storedValues = JSON.parse(localStorage.getItem("propValues")) || {};
  const labels = Object.keys(storedValues);
  const data = Object.values(storedValues).map(Number);

  if (labels.length === 0) return;

  const combined = labels.map((label, index) => ({ label, value: data[index] }));
  combined.sort((a, b) => b.value - a.value);

  const sortedLabels = combined.map(item => item.label);
  const sortedData = combined.map(item => item.value);

  if (chartInstance2) {
    chartInstance2.destroy();
  }

  const container = chartCanvas2.value.parentElement;
  const containerWidth = container.clientWidth;
  const containerHeight = container.clientHeight;

  // حساب الأبعاد بناءً على حجم الحاوية
  chartCanvas2.value.width = containerWidth * (window.devicePixelRatio || 1);
  chartCanvas2.value.height = containerHeight * (window.devicePixelRatio || 1);
  chartCanvas2.value.style.width = `${containerWidth}px`;
  chartCanvas2.value.style.height = `${containerHeight}px`;

  const isPrinting = window.matchMedia('print').matches;

  chartInstance2 = new Chart(chartCanvas2.value.getContext("2d"), {
    type: "bar",
    data: {
      labels: sortedLabels,
      datasets: [{
        label: "Hazard Level",
        data: sortedData,
        backgroundColor: sortedData.map(getColor),
        borderColor: '#000000',
        borderWidth: 1,
        borderRadius: 4,
        barThickness: isPrinting ? 40 : 30,
      }],
    },
    options: {
      indexAxis: "y",
      responsive: false,
      maintainAspectRatio: false,
      scales: {
        x: {
          min: 0,
          max: 5,
          ticks: {
            stepSize: 1,
            font: {
              size: isPrinting ? 14 : 12,
              weight: 'bold'
            }
          }
        },
        y: {
          ticks: {
            font: {
              size: isPrinting ? 12 : 10
            }
          }
        }
      },
      plugins: {
        legend: { display: false }
      }
    }
  });
};

onMounted(() => {
  loadDataFromLocalStorage();

  const data = riskStore.getData();
  if (data) {
    groupedStrategies.value = data.groupedStrategies;
    mainKeys.value = data.mainKeys;
    groupedValues.value = data.groupedValues;
  }

  renderRiskMagnitudeChart();
  renderClimateStressorsChart();
  
  // إعادة رسم المخطط عند تغيير حجم النافذة
  window.addEventListener('resize', renderClimateStressorsChart);
});

onBeforeUnmount(() => {
  if (chartInstance2) {
    chartInstance2.destroy();
  }
  window.removeEventListener('resize', renderClimateStressorsChart);
});

const calculateCategoryAverage = (catIndex, colIndex) => {
  let totalSum = 0;
  let count = 0;

  if (tableData.value[catIndex]) {
    tableData.value[catIndex].forEach(row => {
      const value = row[colIndex];

      if (typeof value === 'number' && !isNaN(value) && value > 0) {
        totalSum += value;
        count++;
      }
    });
  }

  const average = count > 0 ? (totalSum / count).toFixed(2) : "0.00";
  return average;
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

const getValuesForNestedKey = (nestedKey, mainKey) => {
  return groupedValues.value[nestedKey]?.[mainKey]?.join(', ') || '';
};

const getNumericValue = (nestedKey, mainKey) => {
  const value = getValuesForNestedKey(nestedKey, mainKey);
  return parseFloat(value.split(',')[0]);
};

const handlePrint = () => {
  localStorage.setItem("savedChartData", JSON.stringify(localStorage.getItem("propValues") || {}));
  
  // Resize SVG for printing
  const originalWidth = chartSvg1.value.getAttribute('width');
  const originalHeight = chartSvg1.value.getAttribute('height');
  
  chartSvg1.value.setAttribute('width', 1200);
  chartSvg1.value.setAttribute('height', 700);
  
  renderRiskMagnitudeChart();
  renderClimateStressorsChart();
  
  setTimeout(() => {
    window.print();
    
    // Restore original size after printing
    setTimeout(() => {
      chartSvg1.value.setAttribute('width', originalWidth);
      chartSvg1.value.setAttribute('height', originalHeight);
      renderRiskMagnitudeChart();
      renderClimateStressorsChart();
    }, 500);
  }, 300);
};

const goBack = () => {
  router.go(-1);
};

const done = () => {
  router.push("/");
};
</script>

<style>
.button-container {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin-top: 2rem;
}

.hazard-label {
  font-weight: normal;
  fill: #111827;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}




@media print {
  thead {
    display: table-header-group;
  }

  tr {
    page-break-inside: avoid;
  }

  .print-page-break {
    page-break-before: always;
  }

  .print-mb-12 {
    margin-bottom: 3rem;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    table-layout: fixed;
  }

  th, td {
    border: 2px solid black;
    padding: 4px;
    text-align: center;
    font-size: 10px;
    word-wrap: break-word;
    max-width: 150px;
    vertical-align: middle;
    text-overflow: ellipsis;
  }

  th {
    background-color: #f3f4f6;
    font-weight: bold;
  }

  @page {
    size: A4 landscape;
    margin: 10mm;
  }
  
  body {
    background: white !important;
    margin: 0 !important;
    padding: 0 !important;
    width: 100% !important;
    height: 100% !important;
  }

  .print\:hidden {
    display: none !important;
  }
  
  .print\:p-0 {
    padding: 0 !important;
  }
  
  .print\:shadow-none {
    box-shadow: none !important;
  }
  
  .print\:h-full {
    height: 100% !important;
  }

  .print\:w-full {
    width: 100% !important;
  }

  .chart-container {
    page-break-inside: avoid;
    break-inside: avoid;
    width: 100% !important;
    height: 100% !important;
   
    margin: 0 auto !important;
    padding: 0 !important;
  }

  svg {
    width: 100% !important;
    height: auto !important;
    max-width: 100% !important;
    transform: scale(1) !important;
    transform-origin: 0 0 !important;
    shape-rendering: geometricPrecision;
    text-rendering: optimizeLegibility;
  }

  .hazard-label {
    font-size: 16px !important;
    font-weight: normal !important;
    fill: #000 !important;
    stroke: white !important;
    stroke-width: 1px !important;
    paint-order: stroke;
  }

  rect {
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
    shape-rendering: crispEdges;
  }

  text {
    font-weight: normal !important;
    fill: black !important;
    font-size: 20px !important;
  }

  .axis-x text,
  .axis-y text,
  .legend text {
    font-size: 20px !important;
    font-weight: normal !important;
  }
}

.axis-x text {
  font-size: 12px;
  font-weight: normal;
}

.axis-y text {
  font-size: 12px;
  font-weight: normal;
}

.legend text {
  font-size: 14px;
  font-weight: normal;
}
 .print\:break-after-avoid {
    break-after: avoid;
    page-break-after: avoid;
  }
  
  .print-chart-container {
    max-height: 600px !important;
    overflow: hidden;
  }
</style>