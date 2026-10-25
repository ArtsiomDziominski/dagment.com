import components from '~/config/filters/advanced/components/components'
import dates from '~/config/filters/advanced/components/dates'
import locations from '~/config/filters/advanced/components/locations'
import address_types from '~/config/filters/advanced/components/address_types'

export default function group_addresses(params = { id: '', hideFilter: [] }) {
  const { id = '', hideFilter = [] } = params
  const idAddresses = id ? `${id}_` : ''

  const children = [
    components({ id: `${idAddresses}address` }),
    dates({ id: `${idAddresses}address` }),
    locations({ id: `${idAddresses}address` }),
    address_types({ id })
  ]

  return {
    id: `addresses`,
    title: 'Addresses',
    icon: '',
    tooltip: 'Filter addresses',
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

