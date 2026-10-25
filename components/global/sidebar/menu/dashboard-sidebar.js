export default [
  {
    name: 'Home',
    href: '/dashboard/'
  },
  {
    name: 'Notifications',
    href: '/dashboard/notifications/'
  },
  {
    name: 'Subscriptions',
    children: [
      {
        name: 'Subscription',
        href: '/dashboard/subscriptions/'
      },
      {
        name: 'Orders',
        href: '/dashboard/orders/'
      }
    ]
  },
  {
    name: 'History',
    children: [
      {
        name: 'Purchased Profiles',
        href: '/dashboard/history/purchases/profiles/companies/'
      },
      {
        name: 'Views History',
        href: '/dashboard/history/views/companies/'
      },
      {
        name: 'Search history',
        href: '/dashboard/history/search/companies/'
      }
    ]
  },
  {
    name: 'Support',
    href: '/dashboard/support/'
  },
  {
    name: 'Settings',
    children: [
      {
        name: 'Profile',
        href: '/dashboard/settings/profile/'
      },
      {
        name: 'Security',
        href: '/dashboard/settings/security/'
      },
      {
        name: 'Notifications',
        href: '/dashboard/settings/notifications/'
      }
    ]
  }
]
