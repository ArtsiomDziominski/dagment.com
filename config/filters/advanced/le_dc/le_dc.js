import types from '~/config/filters/advanced/components/types'
import data from '~/config/filters/advanced/components/data'
import dates from '~/config/filters/advanced/components/dates'
import number_of_records from '~/config/filters/advanced/components/number_of_records'
import group_addresses from '~/config/filters/advanced/components/group/group_addresses'
import group_authorities from '~/config/filters/advanced/components/group/group_authorities'
import group_features from '~/config/filters/advanced/components/group/group_features'
import group_identifiers from '~/config/filters/advanced/components/group/group_identifiers'
import group_participants from '~/config/filters/advanced/components/group/group_participants'
import group_specifications from '~/config/filters/advanced/components/group/group_specifications'
import group_statuses from '~/config/filters/advanced/components/group/group_statuses'

export default {
  id: 'le_dc_',
  title: 'Documents',
  icon: '',
  expandedByDefault: true,
  tooltip: {
    legal_entity: 'Entity restructurings for filtering',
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
    group_authorities({ id: 'document' }),
    data({ id: 'document' }),
    dates({ id: '' }),
    group_features(),
    group_identifiers(),
    number_of_records({ id: '' }),
    group_participants(),
    group_specifications(),
    group_statuses(),
    types({ id: `document` })
  ]
}
