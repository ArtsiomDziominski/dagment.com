import categories from '~/config/filters/advanced/components/categories'
import types from '~/config/filters/advanced/components/types'

export default {
  id: 'inspections',
  title: 'Inspections',
  icon: '',
  tooltip: '',
  badge: {},
  access: {
    disabledForUserStatus: [],
    description: '',
    isShow: true
  },
  modifiers: [],
  children: [
    categories({ id: 'inspection' }),
    types({ id: 'inspection' }),
  ]
}
