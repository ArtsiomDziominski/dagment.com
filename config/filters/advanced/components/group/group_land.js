import types from '~/config/filters/advanced/components/types'
import subdivisions from '~/config/filters/advanced/components/subdivisions'
import land_use from '~/config/filters/advanced/components/land_use'
import land_zoning from '~/config/filters/advanced/components/land_zoning'

export default function group_land(params = { id: '' }) {
  const { id } = params
  const idLand = id ? `${id}_` : ''

  return {
    id: `${idLand}land`,
    title: 'Land',
    icon: '',
    tooltip: 'Filter land',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: [],
    children: [
      subdivisions({ id: `${idLand}` }),
      types({ id: `${idLand}land` }),
      land_use({ id: `${idLand}` }),
      land_zoning({ id: `${idLand}` }),
    ]
  }
}

