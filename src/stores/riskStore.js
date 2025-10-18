import { defineStore } from 'pinia';

export const useRiskStore = defineStore('risk', {
  state: () => ({
    data: null,
  }),
  actions: {
    setData(data) {
      this.data = data;
    },
    getData() {
      return this.data;
    },
  },
});
