import Search from '@/pages/entities/search/search.vue'

const routes = [
  {
    path: '/transactions/search/',
    component: Search,
    name: '/transactions/search/'
  },
  {
    path: '/permits/search/',
    component: Search,
    name: '/permits/search/'
  },
  {
    path: '/financial-statements/search/',
    component: Search,
    name: '/financial-statements/search/'
  },
  {
    path: '/facilities/search/',
    component: Search,
    name: '/facilities/search/'
  },
  {
    path: '/violations/search/',
    component: Search,
    name: '/violations/search/'
  },
  {
    path: '/inspections/search/',
    component: Search,
    name: '/inspections/search/'
  },
  {
    path: '/mergers-and-acquisitions/search/',
    component: Search,
    name: '/mergers-and-acquisitions/search/'
  }
]

export default routes
