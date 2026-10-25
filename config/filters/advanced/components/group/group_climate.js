import locations from '~/config/filters/advanced/components/locations'
import types from '~/config/filters/advanced/components/types'
import fuel from '~/config/filters/advanced/components/fuel'
import methods from '~/config/filters/advanced/components/methods'

export default function group_climate(params = { id: '' }) {
  const { id } = params
  const idClimate = id ? `${id}_` : ''

  return {
    id: 'climate',
    title: 'Climate',
    icon: '',
    tooltip: 'Filter facilities by climate',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: [],
    children: [
      {
        id: 'fuel',
        title: 'Fuel',
        icon: '',
        tooltip: 'Filter facilities by fuel',
        badge: {},
        access: {
          disabledForUserStatus: [],
          description: '',
          isShow: true
        },
        modifiers: [],
        children: [
          fuel({ id: 'climate' }),
          types({ id: 'climate_fuel' }),
        ]
      },
      {
        id: 'methods',
        title: 'Methods',
        icon: '',
        tooltip: 'Filter facilities by methods',
        badge: {},
        access: {
          disabledForUserStatus: [],
          description: '',
          isShow: true
        },
        modifiers: [],
        children: [
          methods({ id: 'climate' }),
          types({ id: 'climate_fuel' }),
        ]
      }
    ]
  }
}

