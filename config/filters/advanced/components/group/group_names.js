import dates from '~/config/filters/advanced/components/dates'
import types from '~/config/filters/advanced/components/types'
import names_1 from '~/config/filters/advanced/components/names_1'

export default function group_names(params = { id: '', hideFilter: [] }) {
  const { id = '', hideFilter = [] } = params

  const children = [
    dates({ id: 'name' }),
    names_1({ id: '' }),
    types({ id: 'name' })
  ]

  return {
    id: 'name',
    title: 'Names',
    icon: '',
    tooltip: 'Filter names',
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
