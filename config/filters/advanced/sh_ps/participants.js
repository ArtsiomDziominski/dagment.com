import measures from '~/config/filters/advanced/components/measures'
import components from '~/config/filters/advanced/components/components'
import locations from '~/config/filters/advanced/components/locations'
import types from '~/config/filters/advanced/components/types'
import dates from '~/config/filters/advanced/components/dates'
import contacts from '~/config/filters/advanced/components/contacts'
import data from '~/config/filters/advanced/components/data'
import documentsCategory from '~/config/filters/advanced/sh_ps/documents'
import featuresCategory from '~/config/filters/advanced/sh_ps/features'
import genders from '~/config/filters/advanced/components/genders'
import authorities from '~/config/filters/advanced/components/authorities'
import authority_locations from '~/config/filters/advanced/components/authority_locations'
import identifiers from '~/config/filters/advanced/components/identifiers'
import entity_types from '~/config/filters/advanced/components/entity_types'
import matching_levels from '~/config/filters/advanced/components/matching_levels'
import names from '~/config/filters/advanced/components/names'
import nationalities from '~/config/filters/advanced/components/nationalities'
import positions from '~/config/filters/advanced/components/positions'
import race from '~/config/filters/advanced/components/race'
import roles from '~/config/filters/advanced/components/roles'
import specifications from '~/config/filters/advanced/components/specifications'
import address_types from '~/config/filters/advanced/components/address_types'
import group_identifiers from '~/config/filters/advanced/components/group/group_identifiers'

export default {
  id: 'participants',
  title: 'Participants',
  icon: '',
  tooltip: 'Filter transactions by participants',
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
        address_types({ id: `identifier`})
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
    documentsCategory({ id: 'participant' }),
    featuresCategory({ id: 'participant' }),
    genders({ id: 'participant' }),
    group_identifiers({ id: 'participant' }),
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
        isShow: true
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
