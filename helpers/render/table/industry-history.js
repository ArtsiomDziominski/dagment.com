import util from '@/helpers/logic/util/util'

export default {
  Industry: ({ item }) => util.getMatchingValue(item, 'matching_industry_id', []),
  Primary: {
    type: 'custom-icon',
    function: ({ item }) => (item.type === 'primary' ? 'check' : ''),
    attrs: {
      fill: '#3ba13f'
    }
  },
  Licensed: {
    type: 'custom-icon',
    function: ({ item }) => (item.type === 'licensed_type' ? 'check' : ''),
    attrs: {
      fill: '#3ba13f'
    }
  }
}
