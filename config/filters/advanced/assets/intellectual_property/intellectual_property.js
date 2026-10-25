import group_addresses from '~/config/filters/advanced/components/group/group_addresses'
import group_amounts from '~/config/filters/advanced/components/group/group_amounts'
import data from '~/config/filters/advanced/components/data'
import dates from '~/config/filters/advanced/components/dates'
import group_features from '~/config/filters/advanced/components/group/group_features'
import group_identifiers from '~/config/filters/advanced/components/group/group_identifiers'
import registry_locations from '~/config/filters/advanced/components/registry_locations'
import number_of_records from '~/config/filters/advanced/components/number_of_records'
import group_specifications from '~/config/filters/advanced/components/group/group_specifications'
import group_statuses from '~/config/filters/advanced/components/group/group_statuses'
import types from '~/config/filters/advanced/components/types'
import entity_types from '~/config/filters/advanced/components/entity_types'
import matching_levels from '~/config/filters/advanced/components/matching_levels'
import names from '~/config/filters/advanced/components/names'
import group_operation_type from '~/config/filters/advanced/components/group/group_operation_type'
import group_positions from '~/config/filters/advanced/components/group_positions'
import group_roles from '~/config/filters/advanced/components/group/group_roles'
import group_contacts from '~/config/filters/advanced/components/group/group_contacts'
import group_classes from '~/config/filters/advanced/components/group/group_classes'
import group_priorities from '~/config/filters/advanced/components/group/group_priorities'
import group_events from '~/config/filters/advanced/components/group/group_events'

export default {
  id: `intellectual_designs`,
  title: 'Industrial designs',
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
      id: `intellectual_designs`,
      title: 'Industrial designs',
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
        group_addresses(),
        group_amounts,
        group_classes(),
        data({ id: 'industrial_design' }),
        dates({ id: '' }),
        group_events(),
        group_features(),
        group_identifiers(),
        registry_locations({ id: 'industrial_design' }),
        number_of_records({ id: '' }),
        group_priorities(),
        group_specifications(),
        group_statuses()
      ]
    },
    {
      id: `members`,
      title: 'Members',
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
        group_addresses({ id: '' }),
        group_contacts(),
        group_identifiers(),
        entity_types({ id: '' }),
        matching_levels({ id: '' }),
        names({ id: '' }),
        number_of_records({ id: '' }),
        group_operation_type,
        group_positions(),
        group_roles(),
        types()
      ]
    }
  ]
}
