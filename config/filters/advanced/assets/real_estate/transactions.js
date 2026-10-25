import group_addresses from '~/config/filters/advanced/components/group/group_addresses'
import group_identifiers from '~/config/filters/advanced/components/group/group_identifiers'
import number_of_records from '~/config/filters/advanced/components/number_of_records'
import data_sources from '~/config/filters/advanced/components/data_sources'
import dates from '~/config/filters/advanced/components/dates'
import documents from '~/config/filters/advanced/assets/real_estate/documents'
import group_features from '~/config/filters/advanced/components/group/group_features'
import group_specifications from '~/config/filters/advanced/components/group/group_specifications'
import group_amounts from '~/config/filters/advanced/components/group/group_amounts'
import data from '~/config/filters/advanced/components/data'
import group_participants from '~/config/filters/advanced/components/group/group_participants'
import group_statuses from '~/config/filters/advanced/components/group/group_statuses'
import deed_types from '~/config/filters/advanced/components/deed_types'
import group_documents from '~/config/filters/advanced/components/group/group_documents'

export default {
  id: `transactions`,
  title: 'Transactions',
  prefixId: 're_tr_',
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
    group_amounts,
    // group_authorities({ id: '' }),
    // categories(),
    // classes(),
    data({ id: 'sale' }),
    // group_contacts(),
    data_sources,
    dates(),
    deed_types(),
    group_documents(),
    // group_events(),
    group_features(),
    // genders(),
    group_identifiers(),
    // entity_types({ id: '' }),
    // matching_levels({ id: '' }),
    // names({ id: '' }),
    // nationalities({ id: '' }),
    number_of_records({ id: '' }),
    group_participants(),
    // group_products_and_services,
    // ownership_share(),
    // group_positions(),
    // race(),
    // group_roles(),
    group_specifications(),
    group_statuses(),
    // types({ id: '' }),
    // use_types(),
    // work_types()
  ]
}
