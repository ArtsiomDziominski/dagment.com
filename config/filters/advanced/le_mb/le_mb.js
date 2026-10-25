import group_addresses from '~/config/filters/advanced/components/group/group_addresses'
import number_of_records from '~/config/filters/advanced/components/number_of_records'
import types from '~/config/filters/advanced/components/types'
import group_contacts from '~/config/filters/advanced/components/group/group_contacts'
import entity_types from '~/config/filters/advanced/components/entity_types'
import group_names from '~/config/filters/advanced/components/group/group_names'
import group_positions from '~/config/filters/advanced/components/group_positions'
import group_identifiers from '~/config/filters/advanced/components/group/group_identifiers'

export default {
  id: 'le_mb_',
  title: 'Members',
  icon: '',
  expandedByDefault: false,
  tooltip: {
    legal_entity: 'Members for filtering',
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
    group_contacts(),
    group_identifiers(),
    entity_types(),
    group_names({ id: '', hideFilter: ['dates'] }),
    number_of_records(),
    group_positions(),
    types()
  ]
}
