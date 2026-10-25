import components from '~/config/filters/advanced/components/components'
import dates from '~/config/filters/advanced/components/dates'
import locations from '~/config/filters/advanced/components/locations'
import types from '~/config/filters/advanced/components/types'
import data from '~/config/filters/advanced/components/data'
import authorities from '~/config/filters/advanced/components/authorities'
import authority_locations from '~/config/filters/advanced/components/authority_locations'
import identifiers from '~/config/filters/advanced/components/identifiers'
import measures from '~/config/filters/advanced/components/measures'
import specifications from '~/config/filters/advanced/components/specifications'
import features from '~/config/filters/advanced/components/features'
import group_amounts from '~/config/filters/advanced/components/group/group_amounts'
import data_sources from '~/config/filters/advanced/components/data_sources'
import number_of_records from '~/config/filters/advanced/components/number_of_records'
import group_participants from '~/config/filters/advanced/components/group/group_participants'
import group_statuses from '~/config/filters/advanced/components/group/group_statuses'

export default {
  id: 'commercial_usage',
  title: 'Commercial usage',
  icon: '',
  tooltip: 'Filter facilities by commercial usage',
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
        components({ id: 'address' }),
        dates({ id: 'address' }),
        locations({ id: 'address' }),
        types({ id: `address`})
      ]
    },
    group_amounts,
    data({ id: 'commercial_use' }),
    data_sources,
    dates({ id: 'commercial_use' }),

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
        data({ id: 'indicator' }),
        dates({ id: 'indicator' }),
        features({ id: 'participant' }),
        types({ id: `indicator` })
      ]
    },
    // genders({ id: 'participant' }),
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
            components({ id: 'identifier_address' }),
            locations({ id: 'identifier_address' }),
            types({ id: `identifier_address`})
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
            authorities({ id: 'identifier' }),
            authority_locations({ id: 'identifier', entity: '' })
          ]
        },
        dates({ id: 'identifier' }),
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
        types({ id: 'identifier' })
      ]
    },
    number_of_records(),
    group_participants(),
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
        data({ id: 'specification' }),
        dates({ id: 'specification' }),
        measures({ id: 'specification' }),
        specifications({ id: 'participant' }),
        types({ id: 'specification' })
      ]
    },
    group_statuses(),
    types({ id: 'commercial_use' })
  ]
}
