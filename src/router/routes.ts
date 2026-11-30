import type { RouteRecordRaw } from 'vue-router'

export const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: () => import('@/pages/HomePage.vue') },
  {
    path: '/productions',
    name: 'productions',
    component: () => import('@/pages/ProductionsPage.vue'),
  },
  {
    path: '/productions/:slug',
    name: 'production',
    component: () => import('@/pages/ProductionPage.vue'),
    props: true,
  },
  { path: '/video', name: 'video', component: () => import('@/pages/VideoPage.vue') },
  { path: '/press', name: 'press', component: () => import('@/pages/PressPage.vue') },
  { path: '/about', name: 'about', component: () => import('@/pages/AboutPage.vue') },
  { path: '/resume', name: 'resume', component: () => import('@/pages/ResumePage.vue') },
  { path: '/contact', name: 'contact', component: () => import('@/pages/ContactPage.vue') },
  { path: '/404', name: 'not-found-page', component: () => import('@/pages/NotFoundPage.vue') },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/pages/NotFoundPage.vue'),
  },
]
