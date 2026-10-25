import components from '~/config/filters/advanced/components/components'
import dates from '~/config/filters/advanced/components/dates'
import types from '~/config/filters/advanced/components/types'
import statuses from '~/config/filters/advanced/components/statuses'
import data from '~/config/filters/advanced/components/data'

export default function group_events(params = { id: '' }) {
  const { id } = params
  const idEvents = id ? `${id}_` : ''

  return {
    id: 'events',
    title: 'Events',
    icon: '',
    tooltip: 'Filter events',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: [],
    children: [
      data({ id: `${idEvents}event` }),
      dates({ id: `${idEvents}event` }),
      {
        id: 'statuses',
        title: 'Statuses',
        icon: '',
        tooltip: 'Filter statuses',
        badge: {},
        access: {
          disabledForUserStatus: [],
          description: '',
          isShow: true
        },
        modifiers: [],
        children: [
          dates({ id: `${idEvents}event_status` }),
          statuses({ filterName: `${idEvents}event`, entity: '' })
        ]
      },
      types({ id: `event` })
    ]
  }
}

