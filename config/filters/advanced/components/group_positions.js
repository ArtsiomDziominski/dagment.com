import components from '~/config/filters/advanced/components/components'
import dates from '~/config/filters/advanced/components/dates'
import locations from '~/config/filters/advanced/components/locations'
import types from '~/config/filters/advanced/components/types'
import positions from '~/config/filters/advanced/components/positions'

export default function group_positions(params = { id: '' }) {
  const { id } = params
  const idGroupPositions = id ? `${id}_` : ''

  return {
    id: 'positions',
    title: 'Positions',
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
      dates({ id: `${idGroupPositions}position` }),
      positions({ id })
    ]
  }
}

