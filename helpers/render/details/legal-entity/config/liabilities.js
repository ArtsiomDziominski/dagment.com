import detailsUtil from '@/helpers/render/details/details-util'

export default (liabilities) => {
  const [dates, liabilitiesData, indicators, specifications] = [
    'dates',
    'liability_data',
    'indicators',
    'specifications'
  ].map((type) => detailsUtil.getTypeNames(liabilities, type))

  return {
    name: 'Liabilities',
    headers: ['Type', 'Purpose', 'Amount', 'Status'],
    items: liabilities,
    counts: ['10', '50'],
    options: {
      dates,
      liabilitiesData,
      indicators,
      specifications
    }
  }
}
