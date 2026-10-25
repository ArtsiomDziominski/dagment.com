import components from '~/config/filters/advanced/components/components'
import locations from '~/config/filters/advanced/components/locations'
import dates from '~/config/filters/advanced/components/dates'
import identifiers from '~/config/filters/advanced/components/identifiers'
import identifier_types from '~/config/filters/advanced/components/identifier_types'
import address_types from '~/config/filters/advanced/components/address_types'
import group_authorities from '~/config/filters/advanced/components/group/group_authorities'

export default function group_identifiers(payload = { id: '' }) {

  const { id } = payload
  const idIdentifiers = id ? `${id}_` : ''

  return {
    id: 'identifiers',
    title: 'Identifiers',
    icon: '',
    tooltip: 'Filter identifiers',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: [],
    children: [
      {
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
          components({ id: `${idIdentifiers}identifier_address` }),
          locations({ id: `${idIdentifiers}identifier_address` }),
          address_types({ id: `${idIdentifiers}identifier`})
        ]
      },
      group_authorities({ id: `${idIdentifiers}identifier` }),
      dates({ id: `${idIdentifiers}identifier` }),
      identifiers({ id }),
      identifier_types({ id })
    ]
  }
}
