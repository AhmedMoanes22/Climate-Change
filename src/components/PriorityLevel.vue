<template>
  <div class="p-8 h-screen ">
    <h1 class="text-2xl font-bold text-center mb-6">{{ title }}</h1>
    
    <!-- Enhanced Animated Toggle Button -->
    <div class="flex justify-center mb-6">
      <div class="relative">
        <button
          @click="toggleTable"
          class="relative px-6 py-3 bg-black text-white font-bold rounded-full shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl focus:outline-none overflow-hidden group"
          :class="{ 'animate-pulse': !isTableVisible }"
        >
          <!-- Animated background waves -->
          <div class="absolute inset-0  opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
          
          <!-- Sparkle effects -->
          <div class="absolute top-0 left-1/4 w-2 h-2 bg-yellow-300 rounded-full animate-ping opacity-75"></div>
          <div class="absolute bottom-1 right-1/3 w-1.5 h-1.5 bg-yellow-200 rounded-full animate-ping opacity-75 delay-300"></div>
          
          <!-- Button content -->
          <span class="relative z-10 flex items-center">
            <span class="mr-2 transition-transform duration-300" :class="{ 'rotate-180': isTableVisible }">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" :d="isTableVisible ? 'M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z' : 'M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z'" clip-rule="evenodd" />
              </svg>
            </span>
            {{ isTableVisible ? '✨ Hide The Work ✨' : '✨ Reveal The Work ✨' }}
          </span>
        </button>
        
        <!-- Floating particles when hovered -->
         </div>
    </div>

    <table v-if="isTableVisible" class="w-full border-collapse border border-gray-300">
      <thead>
        <tr class="bg-gray-200">
          <th class="border border-gray-300 p-2">Title</th>
          <th class="border border-gray-300 p-2">Category</th>
          <th class="border border-gray-300 p-2">Hazard</th>
          <th class="border border-gray-300 p-2">Mean Rating</th>
          <th class="border border-gray-300 p-2">Impact</th>
          <th class="border border-gray-300 p-2">Prob</th>
          <th class="border border-gray-300 p-2">Input C</th>
          <th class="border border-gray-300 p-2">Total</th>
          <th class="border border-gray-300 p-2">Risk Level</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(average, index) in sortedCategoryAverages" :key="index">
          <td class="border border-gray-300 p-2">{{ average.category }}</td>
          <td class="border border-gray-300 p-2">{{ average.item }}</td>
          <td class="border border-gray-300 p-2">{{ average.hazardCategory }}</td>
          <td class="border border-gray-300 p-2">{{ average.hazard }}</td>
          <td class="border border-gray-300 p-2">{{ average.average }}</td>
          <td class="border border-gray-300 p-2">{{ average.prob }}</td>
          <td class="border border-gray-300 p-2">
            {{ calculateInputC(average.average, average.prob) }}
          </td>
          <td :class="getTotalClass(calculateTotal(average.average, average.prob, calculateInputC(average.average, average.prob)))" class="border border-gray-300 p-2">
            {{ calculateTotal(average.average, average.prob, calculateInputC(average.average, average.prob)) }}
          </td>
          <td :class="getRiskLevelClass(getRiskLevel(calculateTotal(average.average, average.prob, calculateInputC(average.average, average.prob))))" class="border border-gray-300 p-2">
            {{ getRiskLevel(calculateTotal(average.average, average.prob, calculateInputC(average.average, average.prob))) }}
          </td>
        </tr>
      </tbody>
    </table>

    <div class="button-container">
      <BlobButton @click="goBack" inverted padding="20px 30px">Previous</BlobButton>
      <BlobButton @click="nextPage">Next</BlobButton>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from "vue";
import { useRouter } from "vue-router";
import BlobButton from "../components/Button.vue";

// إضافة prop لتلقي العنوان من العنصر الأب
defineProps({
  title: {
    type: String,
    required: true, // الخاصية مطلوبة
  },
});

const router = useRouter();
const categoryAverages = ref([]);
const hazardCategories = ref([]);
const tableData = ref([]);
const isTableVisible = ref(true); // ✅ Controls table visibility

// ✅ Toggle function
const toggleTable = () => {
  isTableVisible.value = !isTableVisible.value;
};

// تحميل البيانات عند تحميل الصفحة
onMounted(() => {
  loadData();
});

// دالة لتحميل البيانات من localStorage
const loadData = () => {
  const storedAverages = JSON.parse(localStorage.getItem("categoryAverages")) || [];
  const storedProbs = JSON.parse(localStorage.getItem("propValues")) || {};
  hazardCategories.value = JSON.parse(localStorage.getItem("hazardCategories")) || [];
  tableData.value = JSON.parse(localStorage.getItem("tableData")) || [];

  categoryAverages.value = storedAverages.map(average => {
    return {
      ...average,
      prob: storedProbs[average.hazard] !== undefined ? storedProbs[average.hazard] : "N/A",
      title: average.item // إضافة العنوان لكل عنصر
    };
  });
};

// ترتيب العناصر حسب العنوان
const sortedCategoryAverages = computed(() => {
  return categoryAverages.value.sort((a, b) => {
    if (a.title < b.title) return -1;
    if (a.title > b.title) return 1;
    return 0;
  });
});

const calculateInputC = (average, prob) => {
  if (prob === "N/A" || isNaN(average) || isNaN(prob)) {
    return "N/A";
  }
  return ((parseFloat(average) + parseFloat(prob)) / 2).toFixed(2);
};

const calculateTotal = (average, prob, inputC) => {
  if (prob === "N/A" || inputC === "N/A" || isNaN(average)) {
    return "N/A";
  }
  return (parseFloat(average) + parseFloat(prob) + parseFloat(inputC)).toFixed(2);
};

// دالة تحديد مستوى الخطورة
const getRiskLevel = (total) => {
  if (total === "N/A" || isNaN(total)) {
    return "N/A";
  }
  
  total = parseFloat(total);

  if (total > 13 && total <= 15) return "EXTREMELY HIGH";
  if (total > 11 && total <= 13) return "VERY HIGH";
  if (total > 9 && total <= 11) return "HIGH";
  if (total > 7 && total <= 9) return "MEDIUM";
  if (total >= 0 && total <= 7) return "LOW";

  return "N/A";
};

// دالة لتحديد الفئة اللونية لـ `Total`
const getTotalClass = (total) => {
  if (total === "N/A") return "bg-gray-300";
  
  const value = parseFloat(total);
  
  if (value > 13 && value <= 15) return "bg-red-500";        // Extremely High
  if (value > 11 && value <= 13) return "bg-orange-400";     // Very High
  if (value > 9 && value <= 11) return "bg-[#FFFF00]";       // High (أصفر نقي)
  if (value > 7 && value <= 9) return "bg-[#22c55e]";        // Medium
  if (value >= 0 && value <= 7) return "bg-blue-400";        // Low

  return "bg-gray-300"; // لأي قيمة خارج هذه النطاقات
};
// دالة لتحديد الفئة اللونية لـ `Risk Level`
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

const goBack = () => {
  window.history.back()
};

const nextPage = () => {
  const tableData = categoryAverages.value.map((average) => {
    const total = calculateTotal(average.average, average.prob, calculateInputC(average.average, average.prob));
    const riskLevel = getRiskLevel(total);

    return {
      title: average.category, // اسم العنصر
      hazard: average.hazard, // نوع الخطر
      total, // المجموع النهائي
      riskLevel, // مستوى المخاطرة
      totalClass: getTotalClass(total), // لون Total
    };
  });

  // تخزين البيانات في localStorage
  localStorage.setItem("categoryItems", JSON.stringify(tableData));

  // التوجيه إلى صفحة /risk-magnitude
  router.push("/risk-magnitude");
};

// مراقبة التغييرات في البيانات
watch(categoryAverages, (newValue) => {
  localStorage.setItem("categoryAverages", JSON.stringify(newValue));
}, { deep: true });
</script>

<style scoped>
/* Add this to your global CSS or in a style tag */
@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}
</style>