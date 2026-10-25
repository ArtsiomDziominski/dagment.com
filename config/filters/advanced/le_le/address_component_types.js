import components from '~/config/filters/advanced/components/components'
import dates from '~/config/filters/advanced/components/dates'
import locations from '~/config/filters/advanced/components/locations'
import address_types from '~/config/filters/advanced/components/address_types'

export default {
  id: 'addresses',
  title: 'Addresses',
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
    components({ id: 'address' }),
    dates({ id: 'address' }),
    locations({ id: 'address' }),
    address_types({ id: '' })
  ]
}
