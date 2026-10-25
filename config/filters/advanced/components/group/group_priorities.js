import dates from '~/config/filters/advanced/components/dates'
import group_addresses from '~/config/filters/advanced/components/group/group_addresses'

export default function group_priorities(params = { id: '' }) {
  const { id } = params
  const idPriorities = id ? `${id}_` : ''

  return {
    id: `priorities`,
    title: 'Priorities',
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
      group_addresses({ id: `${idPriorities}priority` }),
      dates({ id: `${idPriorities}priority` })
    ]
  }
}

