import detailsUtil from '@/helpers/render/details/details-util'

export default (violations) => {
  const { getTypeNames } = detailsUtil
  const [dates, inspectionsAndViolations, indicators, specifications] = [
    'dates',
    'inspections_and_violations_data',
    'indicators',
    'transacspecificationstion_data'
  ].map((type) => getTypeNames(violations, type))

  return {
    name: 'Violations',
    headers: [
      'Authority',
      ...dates,
      ...inspectionsAndViolations,
      ...indicators,
      ...specifications,
      'Broken law',
      'Level',
      'Type'
    ],
    items: violations,
    counts: ['10', '50'],
    options: {
      dates,
      inspectionsAndViolations,
      indicators,
      specifications
    }
  }
}
