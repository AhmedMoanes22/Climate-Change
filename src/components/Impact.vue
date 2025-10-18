<template>
  <div class="p-8 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
    <HazardChart />
    <div class="text-center mt-6">
      <button @click="goBack" class="bg-blue-500 text-white px-8 py-3 rounded-lg hover:bg-blue-600">
        Go Back yala
      </button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import HazardChart from "../components/HazardChart.vue";

const router = useRouter();

const goBack = () => {
  router.push("/");
};
</script>
