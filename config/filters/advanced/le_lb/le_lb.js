import group_addresses from '~/config/filters/advanced/components/group/group_addresses'
import data from '~/config/filters/advanced/components/data'
import dates from '~/config/filters/advanced/components/dates'
import number_of_records from '~/config/filters/advanced/components/number_of_records'
import types from '~/config/filters/advanced/components/types'
import group_identifiers from '~/config/filters/advanced/components/group/group_identifiers'
import group_participants from '~/config/filters/advanced/components/group/group_participants'
import group_amounts from '~/config/filters/advanced/components/group/group_amounts'
import group_features from '~/config/filters/advanced/components/group/group_features'
import purposes from '~/config/filters/advanced/components/purposes'
import group_specifications from '~/config/filters/advanced/components/group/group_specifications'
import group_statuses from '~/config/filters/advanced/components/group/group_statuses'

export default {
  id: 'le_lb_',
  title: 'Liabilities',
  icon: '',
  expandedByDefault: false,
  tooltip: {
    legal_entity: 'Liabilities for filtering',
    default: ''
  },
  badge: {},
  access: {
    disabledForUserStatus: [],
    description: '',
    isShow: true,
    entities: ['le_legal_entities']
  },
  children: [
    group_addresses(),
    group_amounts,
    data({ id: '' }),
    dates({ id: '' }),
    group_features(),
    group_identifiers({ id: '' }),
    number_of_records({ id: '' }),
    group_participants(),
    purposes({ id: 'liability' }),
    group_specifications(),
    group_statuses(),
    types({ id: 'liability' })
  ]
}
