import group_addresses from '~/config/filters/advanced/components/group/group_addresses'
import group_identifiers from '~/config/filters/advanced/components/group/group_identifiers'
import number_of_records from '~/config/filters/advanced/components/number_of_records'
import types from '~/config/filters/advanced/components/types'
import data_sources from '~/config/filters/advanced/components/data_sources'
import dates from '~/config/filters/advanced/components/dates'
import documents from '~/config/filters/advanced/assets/real_estate/documents'
import group_features from '~/config/filters/advanced/components/group/group_features'
import group_specifications from '~/config/filters/advanced/components/group/group_specifications'
import group_amounts from '~/config/filters/advanced/components/group/group_amounts'
import group_authorities from '~/config/filters/advanced/components/group/group_authorities'
import categories from '~/config/filters/advanced/components/categories'
import classes from '~/config/filters/advanced/components/classes'
import data from '~/config/filters/advanced/components/data'
import group_events from '~/config/filters/advanced/components/group/group_events'
import group_participants from '~/config/filters/advanced/components/group/group_participants'
import group_products_and_services from '~/config/filters/advanced/components/group/group_products_and_services'
import group_statuses from '~/config/filters/advanced/components/group/group_statuses'
import use_types from '~/config/filters/advanced/components/use_types'
import work_types from '~/config/filters/advanced/components/work_types'
import deed_types from '~/config/filters/advanced/components/deed_types'
import exemptions from '~/config/filters/advanced/components/exemptions'
import group_documents from '~/config/filters/advanced/components/group/group_documents'

export default {
  id: `taxes`,
  title: 'Taxes',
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
    group_authorities({ id: 'tax' }),
    // categories(),
    // classes(),
    data({ id: 'tax' }),
    // group_contacts(),
    data_sources,
    dates(),
    // deed_types(),
    group_documents(),
    // group_events(),
    exemptions(),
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
    types({ id: 'tax' }),
    // use_types(),
    // work_types()
  ]
}
