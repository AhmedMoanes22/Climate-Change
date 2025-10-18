<template>
  <div class="container mx-auto p-6">
    <h2 class="text-2xl font-bold text-center mb-6 animate-text bg-black bg-clip-text text-transparent">
      Final Risk Management Strategies
    </h2>

    <!-- Print Button -->
    <div class="button-container flex justify-center gap-4 mb-6">
      <BlobButton @click="printTable" padding="20px 30px">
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
    </div>

    <!-- Display the Table -->
    <div v-if="groupedStrategies && Object.keys(groupedStrategies).length" class="overflow-x-auto">
      <table id="printable-table" class="w-full border-collapse border-2 border-black p-2 text-center mt-2">
        <thead>
          <tr class="bg-gray-100">
            <th rowspan="2" colspan="2" class="border-2 border-black p-2 text-center" style="width: 20%;">
              Climate change stressors
            </th>
            <th :colspan="mainKeys.length" class="border-2 border-black p-2 text-center" style="width: 25%;">
              Risk magnitude on the OUV
            </th>
            <th rowspan="2" class="border-2 border-black p-2 text-center" style="width: 7%;">Stages of control</th>
            <th rowspan="2" class="border-2 border-black p-2 text-center" style="width: 7%;">Time frame/ Time of intervention</th>
            <th rowspan="2" class="border-2 border-black p-2 text-center" style="width: 7%;">Level of intervention</th>
            <th rowspan="2" class="border-2 border-black p-2 text-center" style="width: 34%;">Treatment strategies</th>
          </tr>
          <tr class="border-2 border-black p-2 text-center">
            <th v-for="(mainKey, index) in mainKeys" :key="index" class="border-2 border-black p-2 text-center" style="width: 12.5%;">
              {{ mainKey }}
            </th>
          </tr>
        </thead>
        <tbody>
          <template v-for="(strategies, hazard) in groupedStrategies" :key="hazard">
            <tr v-for="(item, rowIndex) in strategies" :key="rowIndex" class="border-b">
              <!-- Climate change stressors -->
              <td v-if="rowIndex === 0" :rowspan="strategies.length" class="border-2 border-black p-2 text-center" style="width: 10%;">
                IPCC scenario 8.5
              </td>
              <td v-if="rowIndex === 0" :rowspan="strategies.length" class="text-xl font-semibold bg-gray-200 p-2" style="width: 10%;">
                {{ hazard }}
              </td>

              <!-- Risk magnitude on the OUV -->
              <template v-if="rowIndex === 0">
                <td
                  v-for="(mainKey, keyIndex) in mainKeys"
                  :key="keyIndex"
                  :rowspan="strategies.length"
                  class="border-2 border-black p-2 text-center"
                  :style="{ backgroundColor: getBarColor(getNumericValue(hazard, mainKey)), width: '12.5%' }"
                >
                  {{ getValuesForNestedKey(hazard, mainKey) }}
                </td>
              </template>

              <!-- Other Columns -->
              <td class="border-2 border-black p-2 text-center" style="width: 7%;">{{ item.action }}</td>
              <td class="border-2 border-black p-2 text-center" style="width: 7%;">{{ item.timeFrame }}</td>
              <td class="border-2 border-black p-2 text-center" style="width: 7%;">{{ item.interventionLevel }}</td>
              <td class="border-2 border-black p-2 text-left" style="width: 34%;">{{ item.strategy }}</td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>
    <p v-else class="text-center text-gray-500 mt-4">No strategies available.</p>

    <!-- Back and Next Buttons -->
    <div class="button-container flex justify-center gap-4 mt-6">
      <BlobButton @click="goBack" inverted padding="20px 30px">Back</BlobButton>
      <BlobButton @click="goToPrintPage" padding="20px 30px">Go to Print</BlobButton>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useRiskStore } from '@/stores/riskStore';
import BlobButton from "../components/Button.vue";

const router = useRouter();
const riskStore = useRiskStore();

const groupedStrategies = ref({});
const mainKeys = ref([]);
const groupedValues = ref({});

onMounted(() => {
  const dataQuery = router.currentRoute.value.query.data;
  if (dataQuery) {
    const data = JSON.parse(dataQuery);
    groupedStrategies.value = data.groupedStrategies;
    mainKeys.value = data.mainKeys;
    groupedValues.value = data.groupedValues;

    // Save data to Pinia store
    riskStore.setData(data);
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

const goBack = () => {
  router.go(-1);
};

const goToPrintPage = () => {
  router.push('/print');
};

const printTable = () => {
  const iframe = document.createElement('iframe');
  iframe.style.display = 'none';
  document.body.appendChild(iframe);

  const printContents = document.getElementById("printable-table").cloneNode(true);

  iframe.contentDocument.write(`
    <html>
      <head>
        <title>Final Risk Management Strategies</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 10mm;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            table-layout: fixed;
          }
          th, td {
            border: 2px solid black;
            padding: 8px;
            text-align: center;
            font-size: 12px;
            word-wrap: break-word;
          }
          th {
            background-color: #f3f4f6;
            font-weight: bold;
          }
          tr {
            page-break-inside: avoid;
          }
          thead {
            display: table-header-group;
          }
          .button-container {
            display: none;
          }
          /* Adjusted column widths for print */
          #printable-table th:nth-child(1),
          #printable-table td:nth-child(1) {
            width: 10% !important;
          }
          #printable-table th:nth-child(2),
          #printable-table td:nth-child(2) {
            width: 10% !important;
          }
          #printable-table th:nth-child(3),
          #printable-table td:nth-child(3) {
            width: 25% !important;
          }
          #printable-table th:nth-child(4),
          #printable-table td:nth-child(4) {
            width: 12.5% !important;
          }
          #printable-table th:nth-child(5),
          #printable-table td:nth-child(5) {
            width: 7% !important;
          }
          #printable-table th:nth-child(6),
          #printable-table td:nth-child(6) {
            width: 7% !important;
          }
          #printable-table th:nth-child(7),
          #printable-table td:nth-child(7) {
            width: 7% !important;
          }
          #printable-table th:nth-child(8),
          #printable-table td:nth-child(8) {
            width: 34% !important;
            text-align: left !important;
          }
        </style>
      </head>
      <body>
        ${printContents.outerHTML}
      </body>
    </html>
  `);

  iframe.contentDocument.close();
  iframe.contentWindow.print();
  iframe.contentWindow.onafterprint = () => {
    document.body.removeChild(iframe);
  };
};
</script>

<style scoped>
.button-container {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin-top: 2rem;
}

@media print {
  * {
    visibility: hidden;
  }

  #printable-table,
  #printable-table * {
    visibility: visible;
  }

  #printable-table {
    position: relative;
    width: 100%;
    border-collapse: collapse;
    table-layout: fixed;
  }

  #printable-table th,
  #printable-table td {
    border: 2px solid black;
    padding: 8px;
    text-align: center;
    font-size: 10px;
    word-wrap: break-word;
    white-space: normal;
    vertical-align: middle;
  }

  #printable-table th {
    background-color: #f3f4f6;
    font-weight: bold;
  }

  #printable-table td:nth-child(8) {
    text-align: left !important;
  }

  h2 {
    display: none;
  }

  .button-container {
    display: none;
  }

  body {
    margin: 0;
    padding: 0;
  }
}

/* Screen styles */
#printable-table {
  table-layout: fixed;
  width: 100%;
}

#printable-table th,
#printable-table td {
  word-wrap: break-word;
  white-space: normal;
}

#printable-table td:nth-child(8) {
  text-align: left;
  padding-left: 10px;
}
</style>