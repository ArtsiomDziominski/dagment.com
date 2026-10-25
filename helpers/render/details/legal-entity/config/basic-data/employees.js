import detailsUtil from '@/helpers/render/details/details-util'

export default (items) => {
  const [dates] = ['employees_number_dates'].map((type) => detailsUtil.getTypeNames(items, type))
  const headers = ['Employees #', 'Employees', ...dates, 'Relevance']

  return {
    name: 'Employees',
    headers,
    items,
    relevance: true,
    counts: ['10', '50', 'All'],
    options: {
      dates
    }
  }
}
