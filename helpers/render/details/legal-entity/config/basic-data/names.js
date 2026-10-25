import util from '@/helpers/logic/util/util'
export default (items) => {
  const dateTypes = []
  for (const item of items) {
    if (item.name_dates) {
      for (const date of item.name_dates) {
        dateTypes.push(date.type_name)
      }
    }
  }
  const headers = ['Name', 'Type', ...util.unique(dateTypes), 'Relevance']

  return {
    name: 'Names',
    headers,
    items,
    relevance: true,
    counts: ['10', '50', 'All']
  }
}
