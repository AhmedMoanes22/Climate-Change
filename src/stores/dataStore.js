import { defineStore } from 'pinia';

export const useDataStore = defineStore('data', {
  state: () => ({
    groupedStrategies: {},
    mainKeys: [],
    groupedValues: {},
  }),
  actions: {
    setData(data) {
      this.groupedStrategies = data.groupedStrategies;
      this.mainKeys = data.mainKeys;
      this.groupedValues = data.groupedValues;
    },
    getData() {
      return {
        groupedStrategies: this.groupedStrategies,
        mainKeys: this.mainKeys,
        groupedValues: this.groupedValues,
      };
    },
  },
});