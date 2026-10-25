import $util from '@/helpers/logic/util/util'

export default {
  Type: 'type_name',
  'Start date': {
    type: 'html',
    getValue: (item) => {
      if (item.legal_entities.industries) {
        return item.legal_entities.industries.map((e) => e.industry_name).join(', ')
      }
      return item.legal_entities.industries
    }
  },
  'End date': {
    type: 'html',
    getValue: (item) => {
      if (item.legal_entities.industries) {
        return item.legal_entities.industries.map((e) => e.industry_name).join(', ')
      }
      return item.legal_entities.industries
    }
  },
  default: ''
}
