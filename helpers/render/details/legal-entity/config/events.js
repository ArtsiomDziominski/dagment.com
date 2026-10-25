import util from '@/helpers/logic/util/util'

export default (items) => {
  const dateTypes = util.unique(
    items.map((a) => a.dates?.map((date) => date.type_name) || []).flat()
  )
  return {
    name: 'Events',
    headers: ['Type', ...dateTypes],
    items,
    counts: ['10', '50']
  }
}
