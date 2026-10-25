import types from '~/config/filters/advanced/components/types'
import levels from '~/config/filters/advanced/components/levels'

const id = 'violation'

export default {
  id: 'violation',
  title: 'Violations',
  icon: '',
  tooltip: 'Filter facilities by violations',
  badge: {},
  access: {
    disabledForUserStatus: [],
    description: '',
    isShow: true
  },
  modifiers: [],
  children: [
    levels({ id }),
    types({ id })
  ]
}
