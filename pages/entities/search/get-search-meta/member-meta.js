export default {
  '/connections/search/': [
    `Company connections search - People and business relationships database`,
    `Explore company connections across individuals and organizations. Discover executives, shareholders, partners, and more in one powerful search tool.`
  ],
  '/connections/search/f/position-{position_uri}-{position_id}/': [
    '{position_name} search - Employee database lookup',
    'Search for {position_name} by name or company. Up-to-date comprehensive employee database.'
  ],
  '/connections/search/f/position-{position_uri}-{position_id}-address-{location_uri}-{location_id}/':
    [
      '{location_name} {position_name} search - Employee database lookup',
      'Search for {position_name} in {location_name} by name or company. Up-to-date comprehensive {location_name} employee database.'
    ],
  '/connections/search/f/position-{position_uri}-{position_id}-contact-{contact_type_uri}/': [
    '{position_name} {contact_type_name} search - Employee contact database lookup',
    'Search for {position_name} {contact_type_name} contact data by name or company. Up-to-date comprehensive employee {contact_type_name} database.'
  ],
  '/connections/search/f/position-{position_uri}-{position_id}-address-{location_uri}-{location_id}-contact-{contact_type_uri}/':
    [
      '{location_name} {position_name} {contact_type_name} search - Employee database lookup',
      'Search for {position_name} {contact_type_name} in {location_name} by name or company. Up-to-date comprehensive {location_name} employee contact database.'
    ]
}
