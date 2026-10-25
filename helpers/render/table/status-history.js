import util from '@/helpers/logic/util/util'

export default {
  Status: {
    type: 'status',
    function: ({ item, $store }) =>
      util.getMatchingValue(item, 'matching_legal_entity_status_id', $store.LegalEntitiesStatuses)
  },
  'Effective date:': ({ item }) =>
    util.getDate(item.status_dates, 'date_full', 'effective_actual', true),
  'Expiration date': ({ item }) =>
    util.getDate(item.status_dates, 'date_full', 'expiration_actual', true),
  'Change date': ({ item }) => util.getDate(item.status_dates, 'date_full', 'change_actual', true),
  'Change reason': ({ item }) =>
    item.status_data.find((e) => e.type === 'change_reason_current').value
}
