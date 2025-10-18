<script setup>
import { RouterLink, RouterView } from "vue-router";
import { createPinia } from 'pinia'; // استيراد Pinia
</script>

<template>
  <router-view v-slot="{ Component }">
    <transition name="fade" mode="out-in">
      <component :is="Component" />
    </transition>
  </router-view>
</template>

<style>

/* تأثيرات الانتقال */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>