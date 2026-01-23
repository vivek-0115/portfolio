import { createRouter, createWebHistory } from "vue-router";

const MainLayout = () => import("../views/MainLayout.vue");
const InterestCalculator = () => import("../views/tools/IntrestCalculator.vue");

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      component: MainLayout,
      children: [
        {
          path: "",
          name: "Portfolio",
          component: { template: "<div></div>" }, // handled by v-if in layout
        },
        {
          path: "tools/interest-calculator",
          name: "Interest Calculator",
          component: InterestCalculator,
        },
      ],
    },
  ],
});

export default router;
