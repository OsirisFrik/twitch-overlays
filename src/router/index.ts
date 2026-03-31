import {
  createRouter,
  createWebHistory,
  type RouteRecordRaw,
} from 'vue-router';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/coding-stream',
    name: 'CodingStreamOverlay',
    component: () => import('../overlays/CodingStreamOverlay.vue'),
  },
  {
    path: '/gameplay',
    name: 'GameplayOverlay',
    component: () => import('../overlays/GameplayOverlay.vue'),
  },
  {
    path: '/starting-soon',
    name: 'StartingSoonOverlay',
    component: () => import('../overlays/StartingSoonOverlay.vue'),
  },
  {
    path: '/ending',
    name: 'EndingOverlay',
    component: () => import('../overlays/EndingOverlay.vue'),
  },
  {
    path: '/brb',
    name: 'BrbOverlay',
    component: () => import('../overlays/BrbOverlay.vue'),
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
