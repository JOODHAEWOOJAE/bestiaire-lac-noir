import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'bestiaire',
      component: () => import('../views/BestiaireView.vue'),
    },
    {
      path: '/invoquer',
      name: 'invocation',
      component: () => import('../views/InvocationView.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue'),
    },
  ],
})

export default router