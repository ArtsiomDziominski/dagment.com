import Search from '@/pages/entities/search/search.vue'

const base = '/contacts/search/f'
// prettier-ignore
const config = {
  '/industry-{industry_uri}-{industry_id}/': '/industry-:industryUri/',
  '/jurisdiction-{location_uri}-{location_id}/': '/jurisdiction-:jurisdictionUri/',
  '/type-{contact_type_uri}-industry-{industry_uri}-{industry_id}-address-{location_uri}-{location_id}/': '/type-:contactTypeUri-industry-:industryUri-address-:jurisdictionUri/',
  '/type-{contact_type_uri}-industry-{industry_uri}-{industry_id}/': '/type-:contactTypeUri-industry-:industryUri/',
  '/type-{contact_type_uri}-address-{location_uri}-{location_id}/': '/type-:contactTypeUri-address-:jurisdictionUri/',
  '/type-{contact_type_uri}/': '/type-:contactTypeUri/',
  '/type-email-industry-{industry_uri}-{industry_id}-jurisdiction-{location_uri}-{location_id}/': '/type-email-industry-:industryUri-jurisdiction-:jurisdictionUri/',
  '/type-email-jurisdiction-{location_uri}-{location_id}/': '/type-email-jurisdiction-:jurisdictionUri/',
  '/type-fax-jurisdiction-{location_uri}-{location_id}/': '/type-fax-jurisdiction-:jurisdictionUri/',
}

const routes = Object.entries(config).map(([name, path]) => ({
  path: `${base}${path}`,
  component: Search,
  name: `${base}${name}`
}))

export default [
  {
    path: '/contacts/search/',
    component: Search,
    name: '/contacts/search/'
  },
  ...routes
]
