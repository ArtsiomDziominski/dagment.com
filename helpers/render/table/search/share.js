import util from '@/helpers/logic/util/util'

export default {
  'Total capital': 'shares.total_price',
  'Share par value': 'shares.par_value',
  Currency: {
    function: ({ item, $store }) =>
      util.getMatchingValue(item.currencies[0], 'matching_currency_id', $store.Currencies),
    attrs: {
      classes: 'ws-nowrap'
    }
  },
  'Total shares': ({ item }) => item.shares.value,
  Kind: ({ item }) => util.convString(item.shares.kind),
  Type: ({ item }) => util.convString(item.shares.type),
  Class: {
    function: ({ item }) => util.convString(item.shares.class),
    attrs: {
      classes: 'ws-nowrap'
    }
  },
  Company: ({ item }) =>
    item.participants.filter(
      (e) =>
        e.participant_roles.find((f) => f.role === 'legal_entity_current') && e.participant_names
    )[0].participant_names[0].name,
  'Company number': ({ item }) =>
    item.participants.filter((e) =>
      e.participant_identifiers.find((f) => f.type === 'legal_entity_company_number_current')
    )[0].participant_identifiers[0].identifier
}
