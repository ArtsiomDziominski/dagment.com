import util from '@/helpers/logic/util/util'
export default (items) => {
  const headers = util.unique(items.map((a) => a.type_name)).sort()

  return {
    name: 'Dates',
    headers: headers.map((a) => a),
    items,
    counts: ['10', '50', 'All']
  }
}
