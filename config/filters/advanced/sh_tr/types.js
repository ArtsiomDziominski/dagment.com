import types from '~/config/filters/advanced/components/types'

export default {
  id: 'types',
  title: 'Types',
  icon: '',
  tooltip: 'Filter transactions by types',
  badge: {},
  access: {
    disabledForUserStatus: [],
    description: '',
    isShow: true
  },
  modifiers: ['availability'],
  children: [
    types({ id: 'transaction' }),
  ]
}

