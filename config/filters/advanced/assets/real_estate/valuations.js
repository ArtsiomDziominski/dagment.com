import components from '~/config/filters/advanced/components/components'
import dates from '~/config/filters/advanced/components/dates'
import locations from '~/config/filters/advanced/components/locations'
import types from '~/config/filters/advanced/components/types'
import data from '~/config/filters/advanced/components/data'
import authorities from '~/config/filters/advanced/components/authorities'
import authority_locations from '~/config/filters/advanced/components/authority_locations'
import identifiers from '~/config/filters/advanced/components/identifiers'
import group_amounts from '~/config/filters/advanced/components/group/group_amounts'
import objects from '~/config/filters/advanced/components/objects'
import group_features from '~/config/filters/advanced/components/group/group_features'
import number_of_records from '~/config/filters/advanced/components/number_of_records'
import group_participants from '~/config/filters/advanced/components/group/group_participants'
import group_specifications from '~/config/filters/advanced/components/group/group_specifications'
import group_addresses from '~/config/filters/advanced/components/group/group_addresses'
import group_documents from '~/config/filters/advanced/components/group/group_documents'
import group_statuses from '~/config/filters/advanced/components/group/group_statuses'

export default {
  id: 'valuations',
  title: 'Valuations',
  prefixId: 're_vl_',
  icon: '',
  tooltip: 'Filter facilities by valuations',
  badge: {},
  access: {
    disabledForUserStatus: [],
    description: '',
    isShow: true
  },
  modifiers: [],
  children: [
    group_addresses(),
    group_amounts,
    {
      id: 'assessments',
      title: 'Assessments',
      icon: '',
      tooltip: 'Filter assessments',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: [],
      children: [
        objects({ id: 'assessed' }),
        types({ id: `assessed_value`})
      ]
    },
    data(),
    {
      id: 'data_source',
      title: 'Data sources',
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
        locations({ id: 'data_source' })
      ]
    },
    dates({ id: '' }),
    group_documents(),
    group_features(),
    {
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
          tooltip: 'Filter group_addresses',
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
    group_specifications(),
    group_statuses()
  ]
}
