import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: () => import('../views/MapHome.vue') },
  { path: '/spot/:id', name: 'spot', component: () => import('../views/SpotDetail.vue') },
  { path: '/background', name: 'background', component: () => import('../views/Background.vue') },
  { path: '/photo', name: 'photo', component: () => import('../views/Photo.vue') },
  { path: '/food', name: 'food', component: () => import('../views/Food.vue') },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})
