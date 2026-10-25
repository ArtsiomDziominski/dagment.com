// prettier-ignore
export default {
  '/connections/search/f/position-{position_uri}-{position_id}/': [`{position_name} search`],
  '/connections/search/f/position-{position_uri}-{position_id}-address-{location_uri}-{location_id}/': [
    [`{position_name}`, `Search {position_name}`, `/connections/search/f/position-{position_uri}-{position_id}/`],
    `{location_name} {position_name} search`
  ],
  '/connections/search/f/position-{position_uri}-{position_id}-contact-{contact_type_uri}/': [
    [`{position_name}`, `Search {position_name}`, `/connections/search/f/position-{position_uri}-{position_id}/`],
    `{position_name} {contact_type_name} search`
  ],
  '/connections/search/f/position-{position_uri}-{position_id}-address-{location_uri}-{location_id}-contact-{contact_type_uri}/': [
    [`{position_name}`, `Search {position_name}`, `/connections/search/f/position-{position_uri}-{position_id}/`],
    [`{location_name} {position_name}	`, `Search {position_name} in {location_name}`, `/connections/search/f/position-{position_uri}-{position_id}-address-{location_uri}-{location_id}/`],
    `{location_name} {position_name} {contact_type_name} search`],
}
