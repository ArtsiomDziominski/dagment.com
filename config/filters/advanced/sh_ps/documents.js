import components from '~/config/filters/advanced/components/components'
import locations from '~/config/filters/advanced/components/locations'
import types from '~/config/filters/advanced/components/types'
import data from '~/config/filters/advanced/components/data'
import dates from '~/config/filters/advanced/components/dates'
import identifiers from '~/config/filters/advanced/components/identifiers'
import group_authorities from '~/config/filters/advanced/components/group/group_authorities'
import address_types from '~/config/filters/advanced/components/address_types'
import identifier_types from '~/config/filters/advanced/components/identifier_types'

export default function documentsCategory(params = { id: '' }) {
  const { id } = params
  const idDocuments = id ? `${id}_` : ''

  return {
    id: 'documents',
    title: 'Documents',
    icon: '',
    tooltip: 'Filter transactions by documents',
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
        tooltip: 'Filter transactions by addresses',
        badge: {},
        access: {
          disabledForUserStatus: [],
          description: '',
          isShow: true
        },
        modifiers: [],
        children: [
          components({ id: `participant_document_address` }),
          locations({ id: `participant_document_address` }),
          address_types({ id: 'participant_document' })
        ]
      },
      group_authorities({ id: 'participant_document' }),
      data({ id: 'participant_document' }),
      dates({ id: `participant_document` }),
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
          identifiers({ id: 'participant_document' }),
          identifier_types({ id: `participant_document` })
        ]
      },
      types({ id: `participant_document` })
    ]
  }
}
