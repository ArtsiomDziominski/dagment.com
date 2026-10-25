import detailsUtil from '@/helpers/render/details/details-util'

export default (items) => {
  const addressComponentsTypeNames = detailsUtil.getAddressComponentsTypeNames(items)
  const [facilities, indicators, specifications] = [
    'facility_data',
    'indicators',
    'specifications'
  ].map((type) => detailsUtil.getTypeNames(items, type))
  const headers = [
    'Type',
    ...addressComponentsTypeNames,
    ...facilities,
    ...indicators,
    ...specifications
  ].filter((a) => a)

  return {
    name: 'Facilities',
    headers,
    items,
    counts: ['10', '50'],
    options: {
      addressComponentsTypeNames,
      facilities,
      indicators,
      specifications
    }
  }
}
