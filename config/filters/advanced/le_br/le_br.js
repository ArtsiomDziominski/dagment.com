import data from '~/config/filters/advanced/components/data'
import dates from '~/config/filters/advanced/components/dates'
import names from '~/config/filters/advanced/le_br/names'
import number_of_records from '~/config/filters/advanced/components/number_of_records'
import types from '~/config/filters/advanced/components/types'
import group_addresses from '~/config/filters/advanced/components/group/group_addresses'
import group_employees from '~/config/filters/advanced/components/group/group_employees'
import group_features from '~/config/filters/advanced/components/group/group_features'
import group_identifiers from '~/config/filters/advanced/components/group/group_identifiers'
import group_participants from '~/config/filters/advanced/components/group/group_participants'
import group_products_and_services from '~/config/filters/advanced/components/group/group_products_and_services'
import group_specifications from '~/config/filters/advanced/components/group/group_specifications'
import group_statuses from '~/config/filters/advanced/components/group/group_statuses'

export default {
  id: 'le_br_',
  title: 'Locations',
  icon: '',
  expandedByDefault: false,
  tooltip: {
    legal_entity: 'Locations for filtering',
    default: ''
  },
  badge: {},
  access: {
    disabledForUserStatus: [''],
    description: '',
    isShow: true,
    entities: ['le_legal_entities']
  },
  children: [
    group_addresses(),
    data({ id: 'branch' }),
    dates({ id: '' }),
    group_employees,
    group_features(),
    group_identifiers(),
    names,
    number_of_records({ id: '' }),
    group_participants(),
    group_products_and_services,
    group_specifications(),
    group_statuses(),
    types({ id: 'branch' })
  ]
}
