const defaultHeaders = ['Legal name', 'Jurisdiction', 'Primary industry', 'Employees', 'Size']
const headersByType = {
  default: ['Website', 'Email', 'Phone', ...defaultHeaders],
  email: ['Email', ...defaultHeaders],
  phone: ['Phone', ...defaultHeaders],
  website: ['Website', ...defaultHeaders]
}

const headers = {
  '/contacts/search/': headersByType.default,
  '/contacts/search/f/industry-{industry_uri}-{industry_id}/': headersByType.default,
  '/contacts/search/f/address-{location_uri}-{location_id}/': headersByType.default,
  '/contacts/search/f/type-{contact_type_uri}/': headersByType.email,
  '/contacts/search/f/type-{contact_type_uri}-industry-{industry_uri}-{industry_id}/':
    headersByType.email,
  '/contacts/search/f/type-{contact_type_uri}-industry-{industry_uri}-{industry_id}-address-{location_uri}-{location_id}/':
    headersByType.email,
  '/contacts/search/f/type-{contact_type_uri}-address-{location_uri}-{location_id}/':
    headersByType.email
}

export default headers
