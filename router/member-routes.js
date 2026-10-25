import Search from '@/pages/entities/search/search.vue'
// import MembersSalesProspecting from '@/pages/members/sales-prospecting.vue'
// import Details from '@/pages/details/details.vue'

const base = '/connections/search/f'

const config = [
  [
    '/position-:positionUri-address-:jurisdictionUri-contact-:contactTypeUri/',
    '/position-{position_uri}-{position_id}-address-{location_uri}-{location_id}-contact-{contact_type_uri}/'
  ],
  [
    '/position-:positionUri-address-:jurisdictionUri/',
    '/position-{position_uri}-{position_id}-address-{location_uri}-{location_id}/'
  ],
  [
    '/position-:positionUri-contact-:contactTypeUri/',
    '/position-{position_uri}-{position_id}-contact-{contact_type_uri}/'
  ],
  ['/position-:positionUri/', '/position-{position_uri}-{position_id}/']
]

const computedRoutes = config.map(([path, name]) => ({
  path: base + path,
  component: Search,
  name: base + name
}))

export default [
  {
    path: '/connections/',
    component: Search,
    name: '/connections/'
  },
  {
    path: '/connections/search/',
    component: Search,
    name: '/connections/search/'
  },
  ...computedRoutes
  // {
  //   path: '/members/sales-prospecting/',
  //   component: MembersSalesProspecting,
  //   name: 'members-sales-prospecting'
  // },
  // {
  //   path: '/members/details/:name/:id/',
  //   component: Details,
  //   name: 'members-details-name-id'
  // }
]
