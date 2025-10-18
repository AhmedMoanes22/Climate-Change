<template>
  <div class="relative inline-block w-full">
    <!-- Selector Button -->
    <button class="blob-btn flex justify-between items-center w-full" @click="toggleDropdown">
      <span class="blob-btn__inner">
        <span class="blob-btn__blobs">
          <span class="blob-btn__blob"></span>
          <span class="blob-btn__blob"></span>
          <span class="blob-btn__blob"></span>
          <span class="blob-btn__blob"></span>
        </span>
      </span>
      <span v-if="selected.length === 0">Select hazards</span>
      <span v-else>{{ selected.join(", ") }}</span>
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
      </svg>
    </button>

    <!-- Dropdown -->
    <div v-if="isOpen" class="absolute z-50 w-full mt-2 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
      <div v-for="option in options" :key="option" @click.stop="toggleSelection(option)" class="flex items-center p-3 hover:bg-gray-50 cursor-pointer transition duration-300">
        <input type="checkbox" :checked="selected.includes(option)" class="form-checkbox text-blue-500" readonly />
        <span class="ml-3 text-gray-700">{{ option }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, defineProps, defineEmits, watch } from "vue";

const props = defineProps({
  options: Array,
  selected: Array
});

const emit = defineEmits(["update:selected"]);

const isOpen = ref(false);
const selected = ref(props.selected || []);

const toggleDropdown = () => {
  isOpen.value = !isOpen.value;
};

const toggleSelection = (option) => {
  if (selected.value.includes(option)) {
    selected.value = selected.value.filter(item => item !== option);
  } else {
    selected.value.push(option);
  }
  emit("update:selected", selected.value);
};

watch(() => props.selected, (newVal) => {
  selected.value = newVal;
});
</script>

<style scoped>
/* Blob Button Styles */
.blob-btn {
  position: relative;
  padding: 14px 20px;
  text-align: center;
  text-transform: uppercase;
  font-size: 16px;
  font-weight: bold;
  background-color: transparent;
  outline: none;
  border: 2px solid black;
  border-radius: 8px;
  transition: color 0.5s;
  cursor: pointer;
}

.blob-btn:hover {
  color: #FFFFFF;
  border-radius: 30px;
}

.blob-btn__inner {
  overflow: hidden;
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  background: #ffffff;
}

.blob-btn__blobs {
  position: relative;
  height: 100%;
  filter: url('#goo');
}

.blob-btn__blob {
  position: absolute;
  top: 2px;
  width: 25%;
  height: 100%;
  background: black;
  border-radius: 100%;
  transform: translate3d(0, 150%, 0) scale(1.7);
  transition: transform 0.45s;
}

.blob-btn__blob:nth-child(1) { left: 0%; transition-delay: 0s; }
.blob-btn__blob:nth-child(2) { left: 30%; transition-delay: 0.08s; }
.blob-btn__blob:nth-child(3) { left: 60%; transition-delay: 0.16s; }
.blob-btn__blob:nth-child(4) { left: 90%; transition-delay: 0.24s; }

.blob-btn:hover .blob-btn__blob {
  transform: translateZ(0) scale(1.7);
}
</style>
