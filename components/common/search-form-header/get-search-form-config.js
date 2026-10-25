// prettier-ignore
const configs = {
  '/companies/search/': [`Search {default_count} companies`],
  '/companies/search/f/indicator-{indicator_uri}/': [
    `{count} {indicator_name} companies`,
    `{indicator_name} companies`
  ],
  '/companies/search/f/indicator-{indicator_uri}-address-{location_uri}-{location_id}/': [
    `{count} {indicator_name} companies in {jurisdiction_name}`,
    `{indicator_name} companies in {jurisdiction_name}`
  ],
  '/companies/search/f/industry-{industry_uri}-{industry_id}/': [
    `{industry_name} companies`,
    `{industry_name} companies`
  ],
  '/companies/search/f/jurisdiction-{location_uri}-{location_id}/': [
    `{count} {jurisdiction_name} companies`,
    `{jurisdiction_name} companies`
  ],
  '/companies/search/f/newly-registered-{n}-days/': [
    `{count} newly registered companies in {days_name} days`,
    `Newly registered companies in {days_name} days`
  ],
  '/companies/search/f/newly-registered-{n}-days-address-{location_uri}-{location_id}/': [
    `{count} newly registered companies in {jurisdiction_name} in {days_name} days`,
    `Newly registered companies in {jurisdiction_name} in {days_name} days`
  ],
  '/companies/search/f/size-{size_uri}/': [
    `{count} {size_name} companies`,
    `{size_name} companies`
  ],
  '/companies/search/f/size-{size_uri}-address-{location_uri}-{location_id}/': [
    `{count} {size_name} size companies in {jurisdiction_name}`,
    `{size_name} size companies in {jurisdiction_name}`
  ],
  '/companies/search/f/kind-{kind_uri}-{kind_id}/': [
    `{count} {kind_name} companies`,
    `{kind_name} companies`
  ],
  '/companies/search/f/kind-{kind_uri}-{kind_id}-address-{location_uri}-{location_id}/': [
    `{count} {kind_name} kind companies in {jurisdiction_name}`,
    `{kind_name} kind companies in {jurisdiction_name}`
  ],
  '/companies/search/f/address-{location_uri}-{location_id}/': [
    `{count} {jurisdiction_name} companies`,
    `{jurisdiction_name} companies`
  ],
  '/companies/search/f/address-{location_uri}-{location_id}-industry-{industry_uri}-{industry_id}/': [
    // TODO MUST HAVE ARRAY OF OPTIONS FOR JURISDICTION TOO
    `{count} {industry_name} companies in {jurisdiction_name}`,
    `{industry_name} companies`
  ],
  '/companies/search/f/employees-{employees_number_uri}/': [
    `{count} {employees_number_name} employee companies`,
    `{employees_number_name} employee companies`
  ],
  '/companies/search/f/employees-{employees_number_uri}-industry-{industry_uri}-{industry_id}/': [
    // TODO MUST HAVE ARRAY OF OPTIONS FOR INDUSTRY TOO
    `{count} {employees_number_name} employee {industry_name} companies`,
    `{employees_number_name} employee companies`
  ],
  '/companies/search/f/employees-{employees_number_uri}-industry-{industry_uri}-{industry_id}-address-{location_uri}-{location_id}/': [
    // TODO MUST HAVE ARRAY OF OPTIONS FOR JURISDICTION & INDUSTRY TOO
    `{count} {employees_number_name} employee {industry_name} companies in {jurisdiction_name}`,
    `{employees_number_name} employee companies`
  ],
  '/companies/search/f/employees-{employees_number_uri}-address-{location_uri}-{location_id}/': [
    // TODO MUST HAVE ARRAY OF OPTIONS FOR JURISDICTION TOO
    `{count} {employees_number_name} employee companies in {jurisdiction_name}`,
    `{employees_number_name} employee companies`
  ],
  '/connections/search/': [`Search {default_count} members`],
  '/real-estate/search/': [`Search {default_count} real estate`],
  '/companies/history/browsing/': [`{count} viewed companies`, 'My viewed companies'],
  '/companies/lists/{list_number}/': [`{count} saved companies`, 'My saved companies'],
  '/companies/monitoring/updates/': [`{count} tracked companies`, 'My tracked companies'],
  'info-page': [`{count} articles`, 'Help center']
}

const getConfigType = (routeName, entityType) => {
  const defaultRoutes = {
    accounting: '/companies/search/',
    facility: '/companies/search/',
    transaction: '/companies/search/',
    permit: '/companies/search/',
    violation: '/companies/search/',
    inspection: '/companies/search/',
    mergers_and_acquisitions: '/companies/search/',
    legal_entity: '/companies/search/',
    real_estate: '/real-estate/search/',
    member: '/connections/search/'
  }
  const DEFAULT_ROUTE_NAME = defaultRoutes[entityType]
  const keys = Object.keys(configs)

  if (keys.includes(routeName)) return routeName
  return DEFAULT_ROUTE_NAME
}
const computeConfig = ([placeholder, buttonLabel = ''], $replaceMatch, routeName) => {
  const placeholders = [$replaceMatch(placeholder)]
  const options = [$replaceMatch(buttonLabel)]
    .filter((a) => a)
    .map((value, index) => ({ id: index, name: value }))

  // TODO: Temporary hardcode solution
  const notCompanyEntity = ['/financial-statements/search/', '/real-estate/', '/connections/'].some(
    (a) => routeName.includes(a)
  )

  if (options.length && !notCompanyEntity) {
    placeholders.push($replaceMatch(`Search {default_count} companies`))
    options.push({ id: 1, name: 'All companies' })
  }

  return {
    placeholders,
    options
  }
}

export default (routeName, entityType, $replaceMatch) => {
  const type = getConfigType(routeName, entityType)
  return computeConfig(configs[type], $replaceMatch, routeName)
}
