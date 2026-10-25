import detailsUtil from '@/helpers/render/details/details-util'
import util from '@/helpers/logic/util/util'

export default (items) => {
  const addressComponentsTypeNames = detailsUtil.getAddressComponentsTypeNames(
    items.map((a) => a.real_estate)
  )
  const objects = items.map((a) => a.objects || []).flat()
  const objectDataTypes = detailsUtil.getTypeNames(objects, 'object_dates')
  sortAddresses(addressComponentsTypeNames)

  return {
    name: 'Real estate',
    headers: [
      'Jurisdiction',
      'Registration number',
      'Category',
      'Type',
      'Use',
      ...objectDataTypes,
      ...addressComponentsTypeNames,
      'Role'
    ],
    items,
    counts: ['10', '50'],
    options: {
      objectDataTypes,
      addressComponentsTypeNames
    }
  }
}

const sortAddresses = (addresses) => {
  const order = [
    'country_name',
    'country_code',
    'post_code',
    'post_code_addition',
    'address_line_1',
    'address_line_2',
    'address_line_3',
    'address_line_4',
    'constituent_country_name',
    'state_name',
    'state_code',
    'county_name',
    'county_code',
    'locality_type',
    'locality_name',
    'post_town_name',
    'city_district_name',
    'neighborhood_name',
    'neighborhood_code',
    'direction_post',
    'street_type',
    'street_name',
    'block_name',
    'block_number',
    'lot_number',
    'direction_(pre)',
    'house_name',
    'house_number',
    'house_orientation_number',
    'building_number',
    'entrance_number',
    'floor_number',
    'room_type',
    'room_number',
    'room_notes',
    'address_unique_id',
    'address_notes'
  ].map((a) => util.convKeyToName(a))

  addresses.sort((a, b) => order.indexOf(a) - order.indexOf(b))
}
