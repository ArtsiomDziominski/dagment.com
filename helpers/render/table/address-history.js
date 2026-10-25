import util from '@/helpers/logic/util/util'

export default {
  Type: ({ item }) =>
    util.convString(item.type.replace(/_mixed_current|_mixed_previous|_current|_previous/gi, '')),
  Previous: {
    type: 'custom-icon',
    function: ({ item }) => (item.type.includes('_previous') ? 'check' : ''),
    attrs: {
      fill: '#e0e0e0'
    }
  },
  'Start date': ({ item }) =>
    util.getDate(item.address_dates, 'date_full', 'effective_actual', true),
  'End date': ({ item }) =>
    util.getDate(item.address_dates, 'date_full', 'expiration_actual', true),
  default: ({ item, header }) =>
    item.address_components.find((e) => util.convString(e.type) === header).name
}
