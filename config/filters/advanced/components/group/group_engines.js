import manufacturers from '~/config/filters/advanced/components/manufacturers'
import models from '~/config/filters/advanced/components/models'
import types from '~/config/filters/advanced/components/types'

export default function group_engines(params = { id: '' }) {
  const { id } = params
  const idEngines = id ? `${id}_` : ''

  return {
    id: `${idEngines}engines`,
    title: 'Engines',
    icon: '',
    tooltip: 'Filter engines',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: [],
    children: [
      manufacturers({ id: 'engine' }),
      models({ id: 'engine' }),
      types({ id: 'engine' })
    ]
  }
}

