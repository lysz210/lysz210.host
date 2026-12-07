import { createMemoryHistory, createRouter } from 'vue-router';

import Cv from 'cv/Cv';

const routes = [
  {
    path: '/',
    component: Cv,
  },
];

export const router = createRouter({
  history: createMemoryHistory(),
  routes,
});
