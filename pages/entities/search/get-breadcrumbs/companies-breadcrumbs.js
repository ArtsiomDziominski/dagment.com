// prettier-ignore
export default {
  '/companies/search/f/indicator-{indicator_uri}/': [`{indicator_name} companies`],
  '/companies/search/f/indicator-{indicator_uri}-address-{location_uri}-{location_id}/': [
    ['{indicator_name}', `Search {indicator_name} companies`, `/companies/search/f/indicator-{indicator_uri}/`],
    [`{location_name}`, `Search companies in {location_name}`, `/companies/search/f/address-{location_uri}-{location_id}/`],
    `{indicator_name} companies in {location_name}`
  ],
  '/companies/search/f/industry-{industry_uri}-{industry_id}/': [`{industry_name} companies`],
  '/companies/search/f/jurisdiction-{location_uri}-{location_id}/': [`Companies registered in {jurisdiction_name}`],
  '/companies/search/f/newly-registered-{n}-days/': [`Companies registered in the last {days_name} days`],
  '/companies/search/f/newly-registered-{n}-days-address-{location_uri}-{location_id}/': [
    [`Registered in the last {days_name} days`, `Search companies registered in the last {days_name} days`, `/companies/search/f/newly-registered-{days_name}-days/`],
    [`{location_name}`, `Search companies in {location_name}`, `/companies/search/f/address-{location_uri}-{location_id}/`],
    `Companies registered in {location_name} in the last {days_name} days`
  ],
  '/companies/search/f/size-{size_uri}/': [`{size_name} companies`],
  '/companies/search/f/size-{size_uri}-address-{location_uri}-{location_id}/': [
    ['{size_name}', `Search {size_name} companies`, `/companies/search/f/size-{size_uri}/`],
    ['{location_name}', `Search companies in {location_name}`, `/companies/search/f/address-{location_uri}-{location_id}/`],
    `{size_name} companies in {location_name}`
  ],
  '/companies/search/f/kind-{kind_uri}-{kind_id}/': [`{kind_name} companies`],
  '/companies/search/f/kind-{kind_uri}-{kind_id}-address-{location_uri}-{location_id}/': [
    ['{kind_name}', `Search {kind_name} companies`, `/companies/search/f/kind-{kind_uri}-{kind_id}/`],
    ['{location_name}', `Search companies in {location_name}`, `/companies/search/f/address-{location_uri}-{location_id}/`],
    `{kind_name} companies in {location_name}`
  ],
  '/companies/search/f/address-{location_uri}-{location_id}/': [`Companies in {location_name}`],
  '/companies/search/f/address-{location_uri}-{location_id}-industry-{industry_uri}-{industry_id}/': [
    ['{location_name}', `Search companies in {location_name}`, `/companies/search/f/address-{location_uri}-{location_id}/`],
    ['{industry_name}', `Search {industry_name} companies`, `/companies/search/f/industry-{industry_uri}-{industry_id}/`],
    `{industry_name} companies in {location_name}`
  ],
  '/companies/search/f/employees-{employees_number_uri}/': [`Companies with {employees_number_name} employees`],
  '/companies/search/f/employees-{employees_number_uri}-industry-{industry_uri}-{industry_id}/': [
    [`{employees_number_name} employees`, `Search companies with {employees_number_name} employees`, `/companies/search/f/employees-{employees_number_uri}/`],
    ['{industry_name}', `Search {industry_name} companies`, `/companies/search/f/industry-{industry_uri}-{industry_id}/`],
    `{industry_name} companies with {employees_number_name} employees`
  ],
  '/companies/search/f/employees-{employees_number_uri}-industry-{industry_uri}-{industry_id}-address-{location_uri}-{location_id}/': [
    [`{employees_number_name} employees`, `Search companies with {employees_number_name} employees`, `/companies/search/f/employees-{employees_number_uri}/`],
    ['{industry_name}', `Search {industry_name} companies with {employees_number_name} employees`, `/companies/search/f/employees-{employees_number_uri}-industry-{industry_uri}-{industry_id}/`],
    ['{location_name}', `Search companies with {employees_number_name} employees in {location_name}`, `/companies/search/f/employees-{employees_number_uri}-address-{location_name}-{location_id}/`],
    `{industry_name} companies with {employees_number_name} employees in {location_name}`
  ],
  '/companies/search/f/employees-{employees_number_uri}-address-{location_uri}-{location_id}/': [
    [`{employees_number_name} employees`, `Search companies with {employees_number_name} employees`, `/companies/search/f/employees-{employees_number_uri}/`],
    [`{location_name}`, `Search companies in {location_name}`, `/companies/search/f/address-{location_uri}-{location_id}/`],
    `Companies with {employees_number_name} employees in {location_name}`
  ]
}
