import { createRouter, createWebHashHistory } from "vue-router";
import HomePage from "../components/HomePage.vue";
import FormPage from "../components/FormPage.vue";
import HazardsSelection from "../components/HazardsSelection.vue";
import ValuesSelection from "../components/ValuesSelection.vue";
import ImpactAssessment from "../components/HazardTable.vue";
import HazardChart from "../components/HazardChart.vue";
import PriorityLevel from "../components/PriorityLevel.vue";
import RiskMagnitude from "../components/RiskMagnitude.vue";
import RiskChart from "../components/RiskChart.vue";
import RiskTreatment from "../components/RiskTreatment.vue";
import Final from "../components/Final.vue";
import Result from "../components/Result.vue";
import PrintPage from "../components/PrintPage.vue";

const routes = [
  { path: "/", component: HomePage },
  { path: "/form", component: FormPage },
  { path: "/hazard-selection", component: HazardsSelection },
  { path: "/hazard-chart", component: HazardChart },
  { path: "/hazard-table", component: ImpactAssessment },
  { path: "/values", component: ValuesSelection },
  { path: "/priority-level", component: PriorityLevel },
  { path: "/risk-magnitude", component: RiskMagnitude },
  { path: "/risk-chart", component: RiskChart },
  { path: "/risk-treatment", component: RiskTreatment },
  { path: "/final", component: Final },
  { path: "/result", component: Result }, // يمكنك إضافة صفحة النتائج لاحقًا
  { path: "/print", component: PrintPage },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

export default router;
