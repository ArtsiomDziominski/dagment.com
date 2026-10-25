import detailsUtil from '@/helpers/render/details/details-util'

export default (inspections) => {
  const { getAddressComponentsTypeNames, getTypeNames } = detailsUtil
  const addressComponentsTypeNames = getAddressComponentsTypeNames(inspections)
  const [dates, indicators, specifications] = [
    'dates',
    'indicators',
    'transacspecificationstion_data'
  ].map((type) => getTypeNames(inspections, type))

  return {
    name: 'Inspections',
    headers: [
      'Authority',
      'Identifier',
      ...dates,
      'Category',
      'Type',
      ...addressComponentsTypeNames,
      ...indicators,
      ...specifications,
      'Status'
    ],
    items: inspections,
    counts: ['10', '50'],
    options: {
      dates,
      addressComponentsTypeNames,
      indicators,
      specifications
    }
  }
}
