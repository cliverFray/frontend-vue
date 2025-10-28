import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue';
import Products from '../views/Products.vue';
import Categories from '../views/Categories.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Dashboard',
      component: Dashboard,
    },
    {
      path: '/products',
      name: 'products',
      
      component: Products,
    },
    {
      path: '/categories',
      name: 'categories',
      
      component: Categories,
    },
  ],
})

export default router
