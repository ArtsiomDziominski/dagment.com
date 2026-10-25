import components from '~/config/filters/advanced/components/components'
import locations from '~/config/filters/advanced/components/locations'
import types from '~/config/filters/advanced/components/types'
import data from '~/config/filters/advanced/components/data'
import dates from '~/config/filters/advanced/components/dates'
import identifiers from '~/config/filters/advanced/components/identifiers'
import group_authorities from '~/config/filters/advanced/components/group/group_authorities'
import address_types from '~/config/filters/advanced/components/address_types'
import identifier_types from '~/config/filters/advanced/components/identifier_types'

export default function group_documents(params = { id: '' }) {
  const { id } = params
  const idDocuments = id ? `${id}_` : ''

  return {
    id: 'documents',
    title: 'Documents',
    icon: '',
    tooltip: 'Filter documents',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: [],
    children: [
      {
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
        children: [
          components({ id: `${idDocuments}document_address` }),
          locations({ id: `${idDocuments}document_address` }),
          address_types({ id: '${idDocuments}document' })
        ]
      },
      group_authorities({ id: '${idDocuments}document' }),
      data({ id: `${idDocuments}document` }),
      dates({ id: `${idDocuments}document` }),
      {
        id: `identifiers`,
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
          identifiers({ id: '${idDocuments}document' }),
          identifier_types({ id: `${idDocuments}document` })
        ]
      },
      types({ id: `${idDocuments}document` })
    ]
  }
}
