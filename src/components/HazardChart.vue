<template>
  <div class="p-6 bg-white shadow-lg rounded-lg mx-auto print-container">
    <div class="print-header">
      <h1 class="print-title">Climate Change Stressors Probability Of Occurrence Chart</h1>
      <div class="print-date">{{ currentDate }}</div>
    </div>
    
    <div class="relative w-full chart-wrapper" :style="{ height: `${chartHeight}px` }">
      <canvas ref="chartCanvas" class="w-full h-full"></canvas>
    </div>

    <div class="flex justify-between mt-6 button-container print-hidden">
      <BlobButton @click="goBack" inverted padding="20px 30px">Previous</BlobButton>
      <BlobButton @click="saveDataAndGoNext">Next</BlobButton>
      <BlobButton @click="saveAndPrint" padding="20px 30px">
        <span class="flex items-center gap-2">
          Print Chart
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062-.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5zm-3 0h.008v.008H15V10.5z"/>
          </svg>
        </span>
      </BlobButton>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from "vue";
import Chart from "chart.js/auto";
import { useRouter } from "vue-router";
import BlobButton from "../components/Button.vue";

const router = useRouter();
const chartCanvas = ref(null);
let chartInstance = null;
let originalDimensions = null;

const currentDate = new Date().toLocaleDateString('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric'
});

const getColor = (value) => {
  const colors = [
    "#A5B4C8", "#3B82F6", "#10B981", 
    "#FCD34D", "#F97316", "#EF4444"
  ];
  return colors[value] || colors[0];
};

const hazardsCount = computed(() => {
  const storedValues = JSON.parse(localStorage.getItem("propValues")) || {};
  return Object.keys(storedValues).length;
});

const chartHeight = computed(() => {
  return Math.max(hazardsCount.value * 80 + 200, 500);
});

const renderChart = (isPrinting = false) => {
  const storedValues = JSON.parse(localStorage.getItem("propValues")) || {};
  const labels = Object.keys(storedValues);
  const data = Object.values(storedValues).map(Number);

  if (labels.length === 0) return;

  const combined = labels.map((label, index) => ({ label, value: data[index] }));
  combined.sort((a, b) => b.value - a.value);

  const sortedLabels = combined.map(item => item.label);
  const sortedData = combined.map(item => item.value);

  if (chartInstance) {
    chartInstance.destroy();
  }

  const container = chartCanvas.value.parentElement;
  chartCanvas.value.width = container.offsetWidth;
  chartCanvas.value.height = container.offsetHeight;

  chartInstance = new Chart(chartCanvas.value.getContext("2d"), {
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
        barThickness: 60, // سماكة ثابتة للجميع
        maxBarThickness: 60, // أقصى سماكة ثابتة
        categoryPercentage: 1.0, // استخدام كامل المساحة الأفقية
        barPercentage: 1.0 // استخدام كامل المساحة الرأسية
      }],
    },
    options: {
      indexAxis: "y",
      responsive: false,
      maintainAspectRatio: false,
      scales: {
        x: {
          beginAtZero: true,
          max: 5,
          min: 0,
          ticks: {
            stepSize: 1,
            font: {
              size: 18,
              weight: 'bold',
              family: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
            },
            color: '#000000'
          },
          grid: {
            color: 'rgba(0, 0, 0, 0.15)',
            drawTicks: false
          }
        },
        y: {
          ticks: {
            font: {
              size: 18,
              weight: 'bold',
              family: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
            },
            color: '#000000',
            padding: 20
          },
          grid: {
            display: false,
          },
          afterFit: function(axis) {
            axis.width = 300; // عرض ثابت لمحور Y
          }
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          enabled: true
        }
      },
      layout: {
        padding: 0 // لا يوجد حواف داخلية
      }
    }
  });
};

const saveDataAndGoNext = () => {
  localStorage.setItem("savedChartData", JSON.stringify(localStorage.getItem("propValues") || {}));
  router.push("/values");
};

const saveAndPrint = () => {
  // حفظ الأبعاد الأصلية
  originalDimensions = {
    containerWidth: chartCanvas.value.parentElement.style.width,
    containerHeight: chartCanvas.value.parentElement.style.height,
    canvasWidth: chartCanvas.value.width,
    canvasHeight: chartCanvas.value.height
  };

  // ضبط أبعاد ثابتة للطباعة
  const printStyles = `
    <style>
      @page { size: A4 landscape; margin: 10mm; }
      body { -webkit-print-color-adjust: exact; }
      .print-container { width: 100%!important; height: auto!important; }
      canvas { width: 100%!important; height: auto!important; max-width: 100%!important; }
    </style>
  `;

  document.head.insertAdjacentHTML('beforeend', printStyles);

  setTimeout(() => {
    window.print();
    setTimeout(() => {
      // إزالة أنماط الطباعة
      const printStyle = document.querySelector('style[data-print]');
      if (printStyle) printStyle.remove();
      
      // استعادة الأبعاد الأصلية
      if (originalDimensions) {
        chartCanvas.value.parentElement.style.width = originalDimensions.containerWidth;
        chartCanvas.value.parentElement.style.height = originalDimensions.containerHeight;
        chartCanvas.value.width = originalDimensions.canvasWidth;
        chartCanvas.value.height = originalDimensions.canvasHeight;
      }
      renderChart();
    }, 300);
  }, 500);
};

const goBack = () => {
  window.history.back();
};

onMounted(() => {
  renderChart();
  window.addEventListener('resize', () => renderChart());
});

onBeforeUnmount(() => {
  if (chartInstance) chartInstance.destroy();
  window.removeEventListener('resize', () => renderChart());
});
</script>

<style scoped>
.print-header {
  margin-bottom: 2rem;
  text-align: center;
  padding-bottom: 1rem;
  border-bottom: 2px solid #000;
}

.print-title {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.print-date {
  display: none;
  font-size: 1.1rem;
  color: #555;
}

.chart-wrapper {
  margin: 0 auto;
}

.button-container {
  margin-top: 2rem;
}

@media print {
  body {
    background: white !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  .print-container {
    position: relative;
    width: 100% !important;
    height: auto !important;
    margin: 0 !important;
    padding: 20px !important;
    box-shadow: none !important;
    background: white !important;
    page-break-inside: avoid;
  }

  .print-header {
    display: block !important;
    margin-bottom: 1rem !important;
    padding-bottom: 0.5rem !important;
  }

  .print-title {
    font-size: 24pt !important;
    margin-bottom: 0.5rem !important;
  }

  .print-date {
    display: block !important;
    font-size: 12pt !important;
  }

  .chart-wrapper {
    height: auto !important;
    min-height: 0 !important;
    margin: 0 auto !important;
    padding: 0 !important;
  }

  .print-hidden {
    display: none !important;
  }
}
</style>