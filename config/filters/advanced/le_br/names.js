import dates from '~/config/filters/advanced/components/dates'
import types from '~/config/filters/advanced/components/types'
import names_1 from '~/config/filters/advanced/components/names_1'

export default {
  id: 'name',
  title: 'Names',
  icon: '',
  tooltip: 'Filter companies by names',
  badge: {},
  access: {
    disabledForUserStatus: [],
    description: '',
    isShow: true
  },
  modifiers: [],
  children: [
    dates({ id: 'name' }),
    names_1({ id: '' }),
    types({ id: 'name' })
  ]
}
