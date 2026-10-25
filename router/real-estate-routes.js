import Search from '@/pages/entities/search/search.vue'

const base = '/real-estate/search/f'
// TODO: rework, must be an object, not array
const config = [
  [
    '/address-:jurisdictionUri-category-:categoryUri/',
    '/address-{location_uri}-{location_id}-category-{category_uri}-{category_id}/'
  ],
  [
    '/address-:jurisdictionUri-indicator-:indicatorUri/',
    '/address-{location_uri}-{location_id}-indicator-{indicator_uri}/'
  ],
  [
    '/address-:jurisdictionUri-land-use-:landUseUri/',
    '/address-{location_uri}-{location_id}-land-use-{land_use_uri}-{land_use_id}/'
  ],
  [
    '/address-:jurisdictionUri-property-use-:propertyUseUri/',
    '/address-{location_uri}-{location_id}-property-use-{property_use_uri}-{property_use_id}/'
  ],
  [
    '/address-:jurisdictionUri-type-:typeUri/',
    '/address-{location_uri}-{location_id}-type-{type_uri}-{type_id}/'
  ],
  ['/address-:jurisdictionUri/', '/address-{location_uri}-{location_id}/'],
  ['/category-:categoryUri/', '/category-{category_uri}-{category_id}/'],
  ['/indicator-:indicatorUri/', '/indicator-{indicator_uri}/'],
  [
    '/jurisdiction-:jurisdictionUri-category-:categoryUri/',
    '/jurisdiction-{location_uri}-{location_id}-category-{category_uri}-{category_id}/'
  ],
  [
    '/jurisdiction-:jurisdictionUri-indicator-:indicatorUri/',
    '/jurisdiction-{location_uri}-{location_id}-indicator-{indicator_uri}/'
  ],
  [
    '/jurisdiction-:jurisdictionUri-land-use-:landUseUri/',
    '/jurisdiction-{location_uri}-{location_id}-land-use-{land_use_uri}-{land_use_id}/'
  ],
  [
    '/jurisdiction-:jurisdictionUri-property-use-:propertyUseUri/',
    '/jurisdiction-{location_uri}-{location_id}-property-use-{property_use_uri}-{property_use_id}/'
  ],
  [
    '/jurisdiction-:jurisdictionUri-type-:typeUri/',
    '/jurisdiction-{location_uri}-{location_id}-type-{type_uri}-{type_id}/'
  ],
  ['/jurisdiction-:jurisdictionUri/', '/jurisdiction-{location_uri}-{location_id}/'],
  ['/land-use-:landUseUri/', '/land-use-{land_use_uri}-{land_use_id}/'],
  ['/property-use-:propertyUseUri/', '/property-use-{property_use_uri}-{property_use_id}/'],
  ['/type-:typeUri/', '/type-{type_uri}-{type_id}/']
]
const computedRoutes = config.map(([path, name]) => ({
  path: base + path,
  component: Search,
  name: base + name
}))

export default [
  {
    path: '/real-estate/search/',
    component: Search,
    name: '/real-estate/search/'
  },
  ...computedRoutes
]
