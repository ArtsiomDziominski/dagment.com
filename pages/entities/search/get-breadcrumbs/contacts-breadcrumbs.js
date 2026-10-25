// prettier-ignore
export default {
  '/contacts/search/f/industry-{industry_uri}-{industry_id}/': [`{industry_name} business contacts`],
  '/contacts/search/f/address-{location_uri}-{location_id}/': [`{jurisdiction_name} business contacts`],
  '/contacts/search/f/type-{contact_type_uri}/': ['Company {contact_type_name} search'],
  '/contacts/search/f/type-{contact_type_uri}-industry-{industry_uri}-{industry_id}/': [
    ['{contact_type_name} contacts', 'Search company {contact_type_name} contacts', '/contacts/search/f/type-{contact_type_uri}/'],
    `{industry_name} companies {contact_type_name} search`
  ],
  '/contacts/search/f/type-{contact_type_uri}-industry-{industry_uri}-{industry_id}-address-{location_uri}-{location_id}/': [
    ['{contact_type_name} contacts', 'Search company {contact_type_name} contacts', '/contacts/search/f/type-{contact_type_uri}/'],
    ['{industry_name} {contact_type_name} contacts', 'Search {industry_name} company {contact_type_name} contacts', `/contacts/search/f/type-{contact_type_uri}-industry-{industry_uri}-{industry_id}/`],
    ['{location_name} {contact_type_name} contacts', 'Search {location_name} company {contact_type_name} contacts', `/contacts/search/f/type-{contact_type_uri}-address-{location_uri}-{location_id}/`],
    `{location_name} {industry_name} companies {contact_type_name} search`
  ],
  '/contacts/search/f/type-{contact_type_uri}-address-{location_uri}-{location_id}/': [
    ['{contact_type_name} contacts', 'Search company {contact_type_name} contacts', '/contacts/search/f/type-{contact_type_uri}/'],
    `{location_name} companies {contact_type_name} search`
  ],
}
