import $util from '@/helpers/logic/util/util'
import companyUtil from '@/helpers/logic/util/company'

export default {
  '#': {
    function: ({ item }) => item.number,
    attrs: {
      short: true
    }
  },
  Name: {
    type: 'link',
    href: ({ item }) => companyUtil.getProfileHref(item),
    path: 'legal_entities.name',
    attrs: {
      style: 'min-width: 250px',
      classes: 'fw-700'
    }
  },
  Status: ({ item }) => $util.convString(item.status),
  Created: ({ item }) => item.created_at.split(' ')[0]
}
