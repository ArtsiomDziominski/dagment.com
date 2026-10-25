import util from '@/helpers/logic/util/util'

export default (items) => {
  const contacts = util.unique(items.map((a) => a.contacts?.map((b) => b.type_name) || []).flat())
  const dateTypes = util.unique(
    items.map((a) => a.dates?.map((date) => date.type_name) || []).flat()
  )
  return {
    name: 'Connections',
    headers: ['Name', 'Position', ...dateTypes, 'Address', ...contacts],
    items,
    counts: ['10', '50'],
    options: {
      contacts,
      dateTypes
    }
  }
}
