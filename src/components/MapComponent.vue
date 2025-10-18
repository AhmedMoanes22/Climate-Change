<template>
  <div>
    <div id="map" style="height: 300px; width: 100%;"></div>
    <div v-if="selectedLocation">
      <button @click="removeMarker" class="bg-black text-white p-2 rounded mt-2">Remove</button>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref, defineEmits } from 'vue';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const selectedLocation = ref(null);
const emit = defineEmits(["location-selected"]);
let marker = null; // متغير لتخزين العلامة

onMounted(() => {
  const map = L.map('map').setView([30.0444, 31.2357], 13); // تغيير الإحداثيات إلى القاهرة

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
  }).addTo(map);

  map.on("click", async (e) => {
    const { lat, lng } = e.latlng;

    // إزالة العلامة السابقة
    if (marker) {
      map.removeLayer(marker);
    }

    // إضافة علامة جديدة
    marker = L.marker([lat, lng]).addTo(map);

    // جلب اسم الموقع باستخدام Nominatim API
    const locationName = await getLocationName(lat, lng);

    selectedLocation.value = { lat, lng, name: locationName };

    // إرسال البيانات إلى المكون الأب
    emit("location-selected", { lat, lng, name: locationName, address: locationName });
  });
});

// دالة لإزالة التحديد
const removeMarker = () => {
  if (marker) {
    marker.remove(); // إزالة العلامة من الخريطة
    marker = null;
  }
  selectedLocation.value = null; // إعادة تعيين الموقع المحدد
  emit("location-selected", null); // إرسال قيمة null لإعادة تعيين العنوان
};

// دالة جلب اسم الموقع من Nominatim API
const getLocationName = async (lat, lng) => {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&accept-language=en`
    );
    const data = await response.json();
    return data.display_name || "Name not available";
  } catch (error) {
    console.error("Error fetching location name:", error);
    return "Name not available";
  }
};
</script>