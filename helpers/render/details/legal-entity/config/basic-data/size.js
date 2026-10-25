import util from '@/helpers/logic/util/util'
export default (items) => {
  const dateTypes = []
  for (const item of items) {
    if (item.types_by_size_dates) {
      for (const date of item.types_by_size_dates) {
        dateTypes.push(date.type_name)
      }
    }
  }
  const headers = ['Size', ...util.unique(dateTypes), 'Relevance']
  return {
    name: 'Size',
    headers,
    items,
    relevance: true,
    counts: ['10', '50', 'All'],
    options: {
      dateTypes
    }
  }
}
