import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/dashboard'
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('@/views/Dashboard.vue')
  },
  {
    path: '/customers',
    name: 'Customers',
    component: () => import('@/views/customers/CustomerList.vue')
  },
  {
    path: '/customers/satisfaction',
    name: 'CustomerSatisfaction',
    component: () => import('@/views/customers/CustomerSatisfaction.vue')
  },
  {
    path: '/projects',
    name: 'Projects',
    component: () => import('@/views/projects/ProjectList.vue')
  },
  {
    path: '/projects/contracts',
    name: 'Contracts',
    component: () => import('@/views/projects/ContractList.vue')
  },
  {
    path: '/projects/lifecycle',
    name: 'Lifecycle',
    component: () => import('@/views/projects/Lifecycle.vue')
  },
  {
    path: '/creative/materials',
    name: 'Materials',
    component: () => import('@/views/creative/Materials.vue')
  },
  {
    path: '/creative/review',
    name: 'Review',
    component: () => import('@/views/creative/Review.vue')
  },
  {
    path: '/creative/versions',
    name: 'Versions',
    component: () => import('@/views/creative/Versions.vue')
  },
  {
    path: '/finance/budget',
    name: 'Budget',
    component: () => import('@/views/finance/Budget.vue')
  },
  {
    path: '/finance/profit',
    name: 'Profit',
    component: () => import('@/views/finance/Profit.vue')
  },
  {
    path: '/finance/invoice',
    name: 'Invoice',
    component: () => import('@/views/finance/Invoice.vue')
  },
  {
    path: '/team/kanban',
    name: 'Kanban',
    component: () => import('@/views/team/Kanban.vue')
  },
  {
    path: '/team/hours',
    name: 'Hours',
    component: () => import('@/views/team/Hours.vue')
  },
  {
    path: '/team/communication',
    name: 'Communication',
    component: () => import('@/views/team/Communication.vue')
  },
  {
    path: '/analytics/roi',
    name: 'ROI',
    component: () => import('@/views/analytics/ROI.vue')
  },
  {
    path: '/analytics/contribution',
    name: 'Contribution',
    component: () => import('@/views/analytics/Contribution.vue')
  },
  {
    path: '/analytics/performance',
    name: 'Performance',
    component: () => import('@/views/analytics/Performance.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
