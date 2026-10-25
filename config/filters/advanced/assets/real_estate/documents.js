import components from '~/config/filters/advanced/components/components'
import locations from '~/config/filters/advanced/components/locations'
import types from '~/config/filters/advanced/components/types'
import authorities from '~/config/filters/advanced/components/authorities'
import authority_locations from '~/config/filters/advanced/components/authority_locations'
import data from '~/config/filters/advanced/components/data'
import dates from '~/config/filters/advanced/components/dates'
import identifiers from '~/config/filters/advanced/components/identifiers'

export default {
  id: 'documents',
  title: 'Documents',
  icon: '',
  tooltip: '',
  badge: {},
  access: {
    disabledForUserStatus: [],
    description: '',
    isShow: false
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
        isShow: false
      },
      modifiers: [],
      children: [
        components({ id: 'document_address' }),
        locations({ id: 'document_address' }),
        types({ id: `document_address`})
      ]
    },
    {
      id: 'authorities',
      title: 'Authorities',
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
        authorities({ id: 'document' }),
        authority_locations({ id: 'document' })
      ]
    },
    data({ id: 'document' }),
    dates({ id: 'document' }),
    {
      id: 'identifiers',
      title: 'Identifiers',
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
        identifiers({ id: `document` }),
        types({ id: `document_identifier` })
      ]
    },
    types({ id: `document` })
  ]
}
