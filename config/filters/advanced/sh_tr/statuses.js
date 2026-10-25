import data from '~/config/filters/advanced/components/data'
import dates from '~/config/filters/advanced/components/dates'
import statuses from '~/config/filters/advanced/components/statuses'

const id = 'status'

export default {
  id,
  title: 'Statuses',
  icon: '',
  tooltip: 'Filter transactions by statuses',
  badge: {},
  access: {
    disabledForUserStatus: [],
    description: '',
    isShow: true
  },
  modifiers: ['availability'],
  children: [
    data({ id }),
    dates({ id }),
    statuses({ filterName: '', entity: '' }),
  ]
}

