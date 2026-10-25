import util from '@/helpers/logic/util/util'

export default (items) => {
  const documentDataTypes = util.unique(
    items.map((a) => a.document_data?.map((b) => b.type_name) || []).flat()
  )
  const dateTypes = util.unique(
    items.map((a) => a.dates?.map((date) => date.type_name) || []).flat()
  )
  return {
    name: 'Documents',
    headers: ['Type', ...documentDataTypes, ...dateTypes],
    items,
    counts: ['10', '50']
  }
}
