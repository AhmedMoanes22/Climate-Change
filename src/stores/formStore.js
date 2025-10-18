import { defineStore } from "pinia";
import { ref } from "vue"; // مطلوب لأنك تستخدم ref()
export const useFormStore = defineStore("formStore", () => {
  const formData = ref({
    monumentType: "",
    name: "",
    yearBuilt: "",
    description: "",
    siteClassification: "",
    location: null,
    address: "",
  });

  const setFormData = (data) => {
    formData.value = { ...data }; // تأكد أن البيانات تُنسخ بشكل صحيح
    console.log("✅ Data stored in Pinia:", formData.value); // تحقق من أن البيانات وصلت
  };

  return { formData, setFormData };
});
