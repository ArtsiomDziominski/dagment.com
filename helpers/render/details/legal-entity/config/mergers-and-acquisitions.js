import util from '@/helpers/logic/util/util'

export default (items) => {
  const participants = items
    .map((a) => a.participants)
    .flat()
    .filter((a) => a)
  const roles = participants
    .map((a) =>
      a.participant_roles?.map(({ role }) => ({
        name: util.convKeyToName(role),
        key: role,
        legal_entity_id: a.legal_entity_id || null
      }))
    )
    .flat()
  const dateTypes = util.unique(items.map((a) => a.dates?.map((b) => b.type_name) || []).flat())
  const mergersAndAcquisitionsData = util.unique(
    items.map((a) => a.merger_and_acquisition_data?.map((b) => b.type_name) || []).flat()
  )
  const indicators = util.unique(
    items.map((a) => a.indicators?.map((b) => b.indicators) || []).flat()
  )
  const specifications = util.unique(
    items.map((a) => a.specifications?.map((b) => b.specifications) || []).flat()
  )
  return {
    name: 'Mergers and acquisitions',
    headers: [
      ...util.unique(roles.map((a) => a.name)),
      'Amount',
      ...dateTypes,
      ...mergersAndAcquisitionsData,
      ...indicators,
      ...specifications,
      'Type'
    ],
    items,
    options: {
      roles,
      dateTypes,
      mergersAndAcquisitionsData,
      indicators,
      specifications
    },
    counts: ['10', '50']
  }
}
