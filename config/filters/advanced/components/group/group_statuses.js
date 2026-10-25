import data from '~/config/filters/advanced/components/data'
import dates from '~/config/filters/advanced/components/dates'
import statuses from '~/config/filters/advanced/components/statuses'

export default function group_statuses(params = { id: '', hideFilter: [] }) {
  const { id = 'status', hideFilter = [] } = params

  const children = [
    data({ id }),
    dates({ id }),
    statuses({ filterName: '', entity: '' }),
  ]

  return {
    id: 'statuses',
    title: 'Statuses',
    icon: '',
    tooltip: 'Filter by statuses',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: [],
    children: hideFilter.length ? children.filter(f => !hideFilter.includes(f.id)) : children
  }
}
