import manufacturers from '~/config/filters/advanced/components/manufacturers'
import models from '~/config/filters/advanced/components/models'
import types from '~/config/filters/advanced/components/types'
import model_modifications from '~/config/filters/advanced/components/model_modifications'

export default function group_manufacturers(params = { id: '' }) {
  const { id } = params
  const idEngines = id ? `${id}_` : ''

  return {
    id: `${idEngines}manufacturers`,
    title: 'Manufacturers',
    icon: '',
    tooltip: 'Filter manufacturers',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: [],
    children: [
      manufacturers({ id: '' }),
      model_modifications({ id: '' }),
      models({ id: '' })
    ]
  }
}

