import manufacturers from '~/config/filters/advanced/components/manufacturers'
import models from '~/config/filters/advanced/components/models'
import types from '~/config/filters/advanced/components/types'

export default function group_propellers(params = { id: '' }) {
  const { id } = params
  const idPropellers = id ? `${id}_` : ''

  return {
    id: `${idPropellers}propellers`,
    title: 'Propellers',
    icon: '',
    tooltip: 'Filter propellers',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: [],
    children: [
      manufacturers({ id: 'propeller' }),
      models({ id: 'propeller' }),
      types({ id: 'propeller' })
    ]
  }
}

