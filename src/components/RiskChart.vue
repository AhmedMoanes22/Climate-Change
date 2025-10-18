<template>
  <div class="p-8 mx-auto h-screen bg-[linear-gradient(to_bottom,_white_70%,_black_30%)]">
    <h1 class="text-2xl font-bold text-center mb-7 ">Risk Magnitude Chart</h1>

    <div 
      ref="chartContainer" 
      class="chart-container bg-white p-6 rounded-xl shadow-lg h-[42rem] flex justify-center items-center print:p-0 print:shadow-none print:h-full print:w-full"
    >
      <svg ref="chartSvg" class="w-full h-full print:w-full print:h-full"></svg>
    </div>

    <div class="button-container print:hidden mt-4">
      <BlobButton @click="goBack" inverted padding="20px 30px">Previous</BlobButton>
      <BlobButton @click="goNext">Next</BlobButton>
      <BlobButton @click="handlePrint" padding="20px 30px">
        <span class="flex items-center gap-2">
          Print 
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
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";
import { useRouter } from "vue-router";
import * as d3 from "d3";
import BlobButton from "../components/Button.vue";

defineProps({
  hideButtons: {
    type: Boolean,
    default: false,
  },
});

const router = useRouter();
const riskData = ref(JSON.parse(localStorage.getItem("riskData")) || {});
const selectedTitles = ref(JSON.parse(localStorage.getItem("selectedTitles")) || []);
const uniqueHazards = ref(JSON.parse(localStorage.getItem("uniqueHazards")) || []);
const riskValues = JSON.parse(localStorage.getItem("riskValues")) || [];
const chartContainer = ref(null);
const chartSvg = ref(null);

const getBarColor = (value) => {
  if (value > 13 && value <= 15) return "#f43f5e";
  if (value > 11 && value <= 13) return "#fb923c";
  if (value > 9 && value <= 11) return "#facc15";
  if (value > 7 && value <= 9) return "#22c55e";
  if (value >= 0 && value <= 7) return "#60a5fa";
  return "#d1d5db";
};

watch(riskData, (newValue) => {
  localStorage.setItem("riskData", JSON.stringify(newValue));
}, { deep: true });

watch(selectedTitles, (newValue) => {
  localStorage.setItem("selectedTitles", JSON.stringify(newValue));
}, { deep: true });

watch(uniqueHazards, (newValue) => {
  localStorage.setItem("uniqueHazards", JSON.stringify(newValue));
}, { deep: true });

onMounted(() => {
  const storedRiskData = JSON.parse(localStorage.getItem("riskData")) || {};
  if (Object.keys(storedRiskData).length > 0) {
    riskData.value = storedRiskData;
    uniqueHazards.value = [...new Set(Object.values(storedRiskData).flatMap(obj => Object.keys(obj)))];
    renderChart();
  } else {
    console.warn("⚠ لم يتم استلام البيانات!");
  }
});

const renderChart = () => {
  d3.select(chartSvg.value).selectAll("*").remove();

  const container = chartContainer.value;
  const svg = d3.select(chartSvg.value);
  
  const isPrinting = window.matchMedia('print').matches;
  
  // Increased margins for better print layout
  const margin = isPrinting 
    ? { top: 100, right: 40, bottom: 120, left: 80 }
    : { top: 100, right: 30, bottom: 150, left: 60 };
  
  // Larger dimensions for printing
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

  const titles = Object.keys(riskData.value);
  const hazards = uniqueHazards.value;
  
  const groupedData = titles.map(title => {
    return {
      title,
      values: hazards.map(hazard => ({
        hazard,
        value: riskData.value[title][hazard] || 0
      }))
    };
  });

  // Increased bar width for printing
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

  // Larger axis font sizes for printing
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

  // Improved hazard labels with larger font and white outline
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

  // Improved value labels with larger font
  bars.append("text")
    .attr("x", d => x1(d.hazard) + x1.bandwidth() / 2)
    .attr("y", d => y(d.value) + 20)
    .attr("text-anchor", "middle")
    .attr("fill", "white")
    .style("font-size", isPrinting ? "16px" : "12px")
    .style("font-weight", "bold")
    .style("text-shadow", "1px 1px 1px black")
    .text(d => d.value);

  // Improved legend with larger text
  const legend = svg.append("g")
    .attr("class", "legend")
    .attr("transform", `translate(${margin.left},${height + margin.top + 60})`);

  const riskLevels = [
    { level: "Extreme (13-15)", color: "#ff0000" },
    { level: "Very High (11-13)", color: "#fb923c" },
    { level: "High (9-11)", color: "#facc15" },
    { level: "Moderate (7-9)", color: "#34d399" },
    { level: "Low (0-7)", color: "#60a5fa" }
  ];

  const legendItems = legend.selectAll(".legend-item")
    .data(riskLevels)
    .enter().append("g")
    .attr("class", "legend-item")
    .attr("transform", (d, i) => `translate(${(i * 200)}, 0)`); // More spacing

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

const goNext = () => {
  router.push("/risk-treatment");
};

const goBack = () => {
  localStorage.removeItem("riskData");
  localStorage.removeItem("selectedTitles");
  localStorage.removeItem("uniqueHazards");
  localStorage.removeItem("riskValues");
  window.history.back();
};

const handlePrint = () => {
  const originalWidth = chartSvg.value.getAttribute('width');
  const originalHeight = chartSvg.value.getAttribute('height');
  
  const printWidth = 1200;
  const printHeight = 700;
  
  chartSvg.value.setAttribute('width', printWidth);
  chartSvg.value.setAttribute('height', printHeight);
  
  renderChart();
  
  setTimeout(() => {
    window.print();
    
    setTimeout(() => {
      chartSvg.value.setAttribute('width', originalWidth);
      chartSvg.value.setAttribute('height', originalHeight);
      renderChart();
    }, 500);
  }, 300);
};
</script>

<style>
.hazard-label {
  font-weight: normal;
  fill: #111827;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

@media print {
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

.button-container {
  display: flex;
  gap: 1rem;
  justify-content: center;
}
</style>