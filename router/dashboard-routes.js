import Dashboard from '@/pages/dashboard.vue'
import DashboardIndex from '@/pages/dashboard/index.vue'
import DashboardNotifications from '@/pages/dashboard/notifications.vue'
import DashboardOrders from '@/pages/dashboard/orders.vue'
import DashboardSubscriptions from '@/pages/dashboard/subscriptions.vue'
import DashboardHistoryPurchasesProfiles from '@/pages/dashboard/history/purchases-profiles.vue'
import DashboardHistoryViews from '@/pages/dashboard/history/views-history.vue'
import DashboardHistorySearch from '@/pages/dashboard/history/search-history.vue'

import DashboardSettings from '@/pages/dashboard/settings.vue'

import DashboardSupport from '@/pages/dashboard/support/support.vue'
import DashboardSupportNumber from '@/pages/dashboard/support/support-number.vue'

export default [
  {
    path: '/dashboard/',
    component: Dashboard,
    children: [
      {
        path: '',
        component: DashboardIndex,
        name: '/dashboard/'
      },
      {
        path: 'notifications/',
        component: DashboardNotifications,
        name: '/dashboard/notifications/'
      },
      {
        path: 'orders/',
        component: DashboardOrders,
        name: '/dashboard/orders/'
      },
      {
        path: 'subscriptions/',
        component: DashboardSubscriptions,
        name: '/dashboard/subscriptions/'
      },
      {
        path: 'settings/',
        component: DashboardSettings,
        name: '/dashboard/settings/'
      },
      {
        path: 'settings/contacts/',
        component: DashboardSettings,
        name: '/dashboard/settings/contacts/'
      },
      {
        path: 'settings/interface/',
        component: DashboardSettings,
        name: '/dashboard/settings/interface/'
      },
      {
        path: 'settings/notifications/',
        component: DashboardSettings,
        name: '/dashboard/settings/notifications/'
      },
      {
        path: 'settings/profile/',
        component: DashboardSettings,
        name: '/dashboard/settings/profile/'
      },
      {
        path: 'settings/security/',
        component: DashboardSettings,
        name: '/dashboard/settings/security/'
      },
      {
        path: 'support/',
        component: DashboardSupport,
        name: '/dashboard/support/'
      },
      {
        path: 'support/topics/:number/',
        component: DashboardSupportNumber,
        name: '/dashboard/support/topics/{topic_number}/'
      },
      {
        path: 'history/purchases/profiles/companies/',
        component: DashboardHistoryPurchasesProfiles,
        name: '/dashboard/history/purchases/profiles/companies/'
      },
      {
        path: 'history/views/companies/',
        component: DashboardHistoryViews,
        name: '/dashboard/history/views/companies/'
      },
      {
        path: 'history/search/companies/',
        component: DashboardHistorySearch,
        name: '/dashboard/history/search/companies/'
      }
    ]
  }
]
