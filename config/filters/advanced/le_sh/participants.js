import components from '~/config/filters/advanced/components/components'
import dates from '~/config/filters/advanced/components/dates'
import locations from '~/config/filters/advanced/components/locations'
import types from '~/config/filters/advanced/components/types'
import contacts from '~/config/filters/advanced/components/contacts'
import data from '~/config/filters/advanced/components/data'
import authorities from '~/config/filters/advanced/components/authorities'
import authority_locations from '~/config/filters/advanced/components/authority_locations'
import identifiers from '~/config/filters/advanced/components/identifiers'
import entity_types from '~/config/filters/advanced/components/entity_types'
import matching_levels from '~/config/filters/advanced/components/matching_levels'
import names from '~/config/filters/advanced/components/names'
import positions from '~/config/filters/advanced/components/positions'
import roles from '~/config/filters/advanced/components/roles'
import measures from '~/config/filters/advanced/components/measures'
import specifications from '~/config/filters/advanced/components/specifications'
import features from '~/config/filters/advanced/components/features'
import genders from '~/config/filters/advanced/components/genders'
import nationalities from '~/config/filters/advanced/components/nationalities'
import race from '~/config/filters/advanced/components/race'



export default {
  id: 'participants',
  title: 'Participants',
  icon: '',
  tooltip: 'Filter facilities by participants',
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
      tooltip: 'Filter transactions by addresses',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: [],
      children: [
        components({ id: 'participant_address' }),
        dates({ id: 'participant_address' }),
        locations({ id: 'participant_address' }),
        types({ id: `participant_address`})
      ]
    },
    {
      id: 'contacts',
      title: 'Contacts',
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
        contacts({ id: 'participant' }),
        data({ id: 'participant_contact' }),
        types({ id: 'participant_contact' })
      ]
    },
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
            components({ id: 'participant_document_address' }),
            locations({ id: 'participant_document_address' }),
            types({ id: `participant_document_address`})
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
            authorities({ id: 'participant_document' }),
            authority_locations({ id: 'participant_document' })
          ]
        },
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
            types({ id: `participant_document_identifier` })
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
        isShow: false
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
    {
      id: 'identifiers',
      title: 'Identifiers',
      icon: '',
      tooltip: 'Filter transactions by identifiers',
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
          tooltip: 'Filter transactions by addresses',
          badge: {},
          access: {
            disabledForUserStatus: [],
            description: '',
            isShow: true
          },
          modifiers: [],
          children: [
            components({ id: 'participant_identifier_address' }),
            locations({ id: 'participant_identifier_address' }),
            types({ id: `participant_identifier_address`})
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
            authorities({ id: 'participant_identifier' }),
            authority_locations({ id: 'participant_identifier', entity: '' })
          ]
        },
        dates({ id: 'participant_identifier' }),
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
            identifiers({ id: 'participant' })
          ]
        },
        types({ id: 'participant_identifier' })
      ]
    },
    entity_types({ id: 'participant' }),
    matching_levels({ id: 'participant' }),
    names({ id: 'participant' }),
    nationalities({ id: 'participant' }),
    {
      id: 'positions',
      title: 'Positions',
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
        dates({ id: 'participant_position' }),
        positions({ id: 'participant' })
      ]
    },
    race({ id: 'participant' }),
    {
      id: 'roles',
      title: 'Roles',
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
        dates({ id: 'participant_role' }),
        roles({ id: 'participant' })
      ]
    },
    {
      id: 'specifications',
      title: 'Specifications',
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
        data({ id: 'participant_specification' }),
        dates({ id: 'participant_specification' }),
        measures({ id: 'participant_specification' }),
        specifications({ id: 'participant' }),
        types({ id: 'participant_specification' })
      ]
    },
    types({ id: 'participant' })
  ]
}
