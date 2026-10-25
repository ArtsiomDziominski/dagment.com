import dates from '~/config/filters/advanced/components/dates'
import operation_types from '~/config/filters/advanced/components/operation_types'
import group_statuses from '~/config/filters/advanced/components/group/group_statuses'

const id = 'operation_type'

export default {
  id: 'operation_type',
  title: 'Operation types',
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
    dates({ id }),
    operation_types({ id: '' }),
    group_statuses({ id: '', hideFilter: ['data'] })
  ]
}
