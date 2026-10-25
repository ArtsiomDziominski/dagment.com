import util from '@/helpers/logic/util/util'

export default {
  Type: ({ item }) =>
    util.convString(
      item.type.replace(
        /legal_entity_|individual_|_mixed_current|_mixed_previous|_current|_previous/gi,
        ''
      )
    ),
  Name: ({ item }) => util.getSafe(() => item.name),
  Previous: {
    type: 'custom-icon',
    function: ({ item }) => util.getSafe(() => (item.type.includes('_previous') ? 'check' : '')),
    attrs: {
      fill: '#e0e0e0'
    }
  },
  'Start date': {
    function: ({ item }) => util.getDate(item.name_dates, 'date_full', 'effective_actual', true),
    attrs: {
      classes: 'ws-nowrap'
    }
  },
  'End date': {
    function: ({ item }) => util.getDate(item.name_dates, 'date_full', 'expiration_actual', true),
    attrs: {
      classes: 'ws-nowrap'
    }
  }
}
