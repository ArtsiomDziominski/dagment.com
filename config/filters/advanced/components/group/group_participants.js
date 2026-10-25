import components from '~/config/filters/advanced/components/components'
import dates from '~/config/filters/advanced/components/dates'
import locations from '~/config/filters/advanced/components/locations'
import types from '~/config/filters/advanced/components/types'
import data from '~/config/filters/advanced/components/data'
import identifiers from '~/config/filters/advanced/components/identifiers'
import entity_types from '~/config/filters/advanced/components/entity_types'
import matching_levels from '~/config/filters/advanced/components/matching_levels'
import names from '~/config/filters/advanced/components/names'
import features from '~/config/filters/advanced/components/features'
import genders from '~/config/filters/advanced/components/genders'
import nationalities from '~/config/filters/advanced/components/nationalities'
import race from '~/config/filters/advanced/components/race'
import group_addresses from '~/config/filters/advanced/components/group/group_addresses'
import group_contacts from '~/config/filters/advanced/components/group/group_contacts'
import group_authorities from '~/config/filters/advanced/components/group/group_authorities'
import group_identifiers from '~/config/filters/advanced/components/group/group_identifiers'
import group_positions from '~/config/filters/advanced/components/group_positions'
import group_roles from '~/config/filters/advanced/components/group/group_roles'
import group_specifications from '~/config/filters/advanced/components/group/group_specifications'
import identifier_types from '~/config/filters/advanced/components/identifier_types'

export default function group_participants(payload = { id: '', hideFilter: [] }) {
  const { id = '', hideFilter = [] } = payload
  const children = [
    group_addresses({ id: 'participant' }),
    group_contacts({ id: 'participant' }),
    dates({ id: 'participant' }),
    {
      id: 'documents',
      title: 'Documents',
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
            components({ id: 'participant_document_address' }),
            locations({ id: 'participant_document_address' }),
            types({ id: `participant_document_address`})
          ]
        },
        group_authorities({ id: 'participant_document' }),
        data({ id: 'participant_document' }),
        dates({ id: 'participant_document' }),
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
            identifiers({ id: `participant_document` }),
            identifier_types({ id: `participant_document` })
          ]
        },
        types({ id: `participant_document` })
      ]
    },
    {
      id: 'features',
      title: 'Features',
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
        data({ id: 'participant_indicator' }),
        dates({ id: 'participant_indicator' }),
        features({ id: 'participant' }),
        types({ id: `participant_indicator` })
      ]
    },
    genders({ id: 'participant' }),
    group_identifiers({ id: 'participant' }),
    entity_types({ id: 'participant' }),
    matching_levels({ id: 'participant' }),
    names({ id: 'participant' }),
    nationalities({ id: 'participant' }),
    group_positions({ id: 'participant' }),
    race({ id: 'participant' }),
    group_roles({ id: 'participant' }),
    group_specifications({ id: 'participant' }),
    types({ id: 'participant' })
  ]

  return {
    id: 'participants',
    title: 'Participants',
    icon: '',
    tooltip: 'Filter participants',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: [],
    children: hideFilter.length ? children.filter((f) => !hideFilter.includes(f.id)) : children
  }
}
