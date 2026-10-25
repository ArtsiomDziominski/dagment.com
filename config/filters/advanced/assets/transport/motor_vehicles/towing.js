import group_addresses from '~/config/filters/advanced/components/group/group_addresses'
import group_authorities from '~/config/filters/advanced/components/group/group_authorities'
import consequences from '~/config/filters/advanced/components/consequences'
import types from '~/config/filters/advanced/components/types'
import correctives from '~/config/filters/advanced/components/correctives'
import data from '~/config/filters/advanced/components/data'
import data_sources from '~/config/filters/advanced/components/data_sources'
import dates from '~/config/filters/advanced/components/dates'
import communication_details from '~/config/filters/advanced/components/components_multiselect'
import defects from '~/config/filters/advanced/components/defects'
import documents from '~/config/filters/advanced/assets/real_estate/documents'
import group_features from '~/config/filters/advanced/components/group/group_features'
import group_identifiers from '~/config/filters/advanced/components/group/group_identifiers'
import number_of_records from '~/config/filters/advanced/components/number_of_records'
import group_participants from '~/config/filters/advanced/components/group/group_participants'
import group_specifications from '~/config/filters/advanced/components/group/group_specifications'
import group_statuses from '~/config/filters/advanced/components/group/group_statuses'

export default {
  id: `recalls`,
  title: 'Recalls',
  prefixId: 'mv_rc_',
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
    // group_amounts,
    // communication_details(),
    group_authorities({ id: 'recall' }),
    consequences(),
    {
      id: 'correctives',
      title: 'Correctives',
      icon: '',
      tooltip: '',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: [],
      children: [correctives(), types({ id: 'corrective' })]
    },
    // categories(),
    // classes(),
    data({ id: 'recall' }),
    // group_contacts(),
    data_sources,
    dates(),
    {
      id: 'defects',
      title: 'Defects',
      icon: '',
      tooltip: '',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: [],
      children: [communication_details(), defects()]
    },
    // equipment(),
    // group_engines(),
    // deed_types(),
    documents,
    // group_events(),
    // exemptions(),
    group_features(),
    // fishing_gear_types(),
    // forebody_types(),
    // freezer_types(),
    // fuel_types({ id: '' }),
    // genders(),
    group_identifiers(),
    // landing_types(),
    // group_manufacturers(),
    // entity_types({ id: '' }),
    // matching_levels({ id: '' }),
    // names({ id: '' }),
    // nationalities({ id: '' }),
    number_of_records({ id: '' }),
    // group_ports(),
    // propulsion_types(),
    // group_propellers(),
    // purposes(),
    group_participants(),
    // group_products_and_services,
    // ownership_share(),
    // group_positions(),
    // race(),
    // group_roles(),
    // group_participants(),
    group_specifications(),
    group_statuses()
    // types({ id: '' }),
    // use_types(),
    // work_types()
    // vms_systems({ id: '' })
  ]
}
