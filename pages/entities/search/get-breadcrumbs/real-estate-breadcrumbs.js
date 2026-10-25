// prettier-ignore
export default {
  '/real-estate/search/f/address-{location_uri}-{location_id}/': [`{jurisdiction_name} real estate`],
  '/real-estate/search/f/address-{location_uri}-{location_id}-category-{category_uri}-{category_id}/': [
    ['{jurisdiction_name}',`/real-estate/search/f/address-{jurisdiction_uri}-{jurisdiction_id}/`],
    ['{category_name}', `/real-estate/search/f/category-{category_uri}-{category_id}/`],
    `{category_name} real estate located in {jurisdiction_name}`
  ],
  '/real-estate/search/f/address-{location_uri}-{location_id}-indicator-{indicator_uri}/': [
    ['{jurisdiction_name}', `/real-estate/search/f/address-{jurisdiction_uri}-{jurisdiction_id}/`],
    ['{indicator_name}', `/real-estate/search/f/indicator-{indicator_uri}/`],
    `{indicator_name} real estate located in {jurisdiction_name}`
  ],
  '/real-estate/search/f/address-{location_uri}-{location_id}-property-use-{property_use_uri}-{property_use_id}/': [
    ['{jurisdiction_name}', `/real-estate/search/f/address-{jurisdiction_uri}-{jurisdiction_id}/`],
    ['{property_use_name}',`/real-estate/search/f/property-use-{property_use_uri}-{property_use_id}/`],
    `{property_use_name} real estate located in {jurisdiction_name}`
  ],
  '/real-estate/search/f/address-{location_uri}-{location_id}-type-{type_uri}-{type_id}/': [
    ['{jurisdiction_name}', `/real-estate/search/f/address-{jurisdiction_uri}-{jurisdiction_id}/`],
    ['{type_name}', `/real-estate/search/f/type-{type_uri}-{type_id}/`],
    `{type_name} real estate located in {jurisdiction_name}`
  ],
  '/real-estate/search/f/category-{category_uri}-{category_id}/': [`{category_name} real estate`],
  '/real-estate/search/f/indicator-{indicator_uri}/': [`{indicator_name} real estate`],
  '/real-estate/search/f/jurisdiction-{location_uri}-{location_id}/': [`{jurisdiction_name} real estate`],
  '/real-estate/search/f/property-use-{property_use_uri}-{property_use_id}/': [`{property_use_name} real estate`],
  '/real-estate/search/f/type-{type_uri}-{type_id}/': [`{type_name} real estate`]
}
