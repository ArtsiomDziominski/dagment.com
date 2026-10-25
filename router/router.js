import Vue from 'vue'
import Router from 'vue-router'

import otherSearchRoutes from './other-search-routes'
import companiesRoutes from './companies-routes'
import contactsRoutes from './contacts-routes'
import member from './member-routes'
import realEstate from './real-estate-routes'

import dashboardRoutes from './dashboard-routes'

import Home from '@/pages/home.vue'

// account
import Account from '@/pages/account/account.vue'
import AccountActivation from '@/pages/account/account-activation.vue'
import PasswordRecovery from '@/pages/account/password-recovery.vue'

// info
import InfoIndex from '@/pages/info/index.vue'
// import InfoPricing from '@/pages/info/pricing.vue'
import InfoContactUs from '@/pages/info/contact-us.vue'
import InfoTopic from '@/pages/info/topic/topic.vue'
import InfoNewPricing from '@/pages/info/new-pricing.vue'
import InfoTermsOfService from '@/pages/info/pages/terms-of-service/documents-terms-of-service-1.vue'
import InfoPrivacyPolicy from '@/pages/info/pages/privacy-policy/documents-privacy-policy-2.vue'
import InfoCookiePolicy from '@/pages/info/pages/cookie-policy/documents-cookie-policy-3.vue'

Vue.use(Router)

const routes = [
  {
    path: '/',
    component: Home,
    name: '/'
  },
  {
    path: '/account/activation/:id/',
    component: AccountActivation,
    name: '/account/activation/{code}/'
  },
  {
    path: '/account/login/',
    component: Account,
    name: '/account/login/'
  },
  {
    path: '/account/password/recovery/',
    component: Account,
    name: '/account/password/recovery/'
  },
  {
    path: '/account/password-recovery/:id/',
    component: PasswordRecovery,
    name: '/account/password/recovery/{code}/'
  },
  {
    path: '/account/sign-up/',
    component: Account,
    name: '/account/sign-up/'
  },
  {
    path: '/info/',
    component: InfoIndex,
    name: '/info/'
  },
  {
    path: '/info/pages',
    component: InfoTopic,
    name: '/info/pages'
  },
  // {
  //   path: '/info/pages/:uri/',
  //   component: InfoTopic,
  //   name: '/info/pages/:uri/'
  // },
  {
    path: '/info/contact-us/',
    component: InfoContactUs,
    name: '/info/contact-us/'
  },
  {
    path: '/info/pricing/',
    component: InfoNewPricing,
    name: '/info/pricing/'
  },
  {
    path: '/info/pages/documents-terms-of-service-1/',
    component: InfoTermsOfService,
    name: '/info/pages/documents-terms-of-service-1/'
  },
  {
    path: '/info/pages/documents-privacy-policy-2/',
    component: InfoPrivacyPolicy,
    name: '/info/pages/documents-privacy-policy-2/'
  },
  {
    path: '/info/pages/documents-cookie-policy-3/',
    component: InfoCookiePolicy,
    name: '/info/pages/documents-cookie-policy-3/'
  }
  // {
  //   path: '/info/new-pricing/',
  //   component: InfoNewPricing,
  //   name: '/info/new-pricing/'
  // }
]

const setRoutesData = (routes) => {
  return routes.map(({ path, component, name, children }) => {
    const route = {
      path,
      component,
      pathToRegexpOptions: { strict: true } // For vue-router 3, to set end slash
      // pathParserOptions: { strict: true }
    }
    if (name) route.name = `${name}___en-us`
    if (children) route.children = setRoutesData(children)
    return route
  })
}

export function createRouter() {
  const result = setRoutesData(
    [
      ...routes,
      ...otherSearchRoutes,
      ...companiesRoutes,
      ...contactsRoutes,
      ...member,
      ...realEstate,
      ...dashboardRoutes
    ].map((route) => ({
      ...route,
      path: `/en-us${route.path}`
    }))
  )
  return new Router({
    // scrollBehavior (to, from, savedPosition) {
    //   return { x: 0, y: 0 }
    // },
    mode: 'history',
    routes: result
  })
}
