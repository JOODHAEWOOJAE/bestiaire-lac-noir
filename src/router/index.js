import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'bestiaire',
      component: () => import('../views/BestiaireView.vue'),
    },
  ],
})

export default router