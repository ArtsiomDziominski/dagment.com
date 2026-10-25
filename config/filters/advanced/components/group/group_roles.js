import components from '~/config/filters/advanced/components/components'
import dates from '~/config/filters/advanced/components/dates'
import locations from '~/config/filters/advanced/components/locations'
import types from '~/config/filters/advanced/components/types'
import roles from '~/config/filters/advanced/components/roles'

export default function group_roles(params = { id: '' }) {
  const { id } = params
  const idAddresses = id ? `${id}_` : ''

  return {
    id: `${idAddresses}roles`,
    title: 'Roles',
    icon: '',
    tooltip: 'Filter role',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: [],
    children: [
      dates({ id: `${idAddresses}role` }),
      roles({ id }),
    ]
  }
}

