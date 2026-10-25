import group_addresses from '~/config/filters/advanced/components/group/group_addresses'
import currencies from '~/config/filters/advanced/components/currencies'
import dates from '~/config/filters/advanced/components/dates'
import number_of_records from '~/config/filters/advanced/components/number_of_records'
import types from '~/config/filters/advanced/components/types'
import group_identifiers from '~/config/filters/advanced/components/group/group_identifiers'
import group_participants from '~/config/filters/advanced/components/group/group_participants'

export default {
  id: 'le_ba_',
  title: 'Bank accounts',
  icon: '',
  expandedByDefault: false,
  tooltip: {
    legal_entity: 'Locations for filtering',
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
    currencies({ id: 'bank_account' }),
    dates({ id: '' }),
    group_identifiers({ id: '' }),
    number_of_records({ id: '' }),
    group_participants(),
    types({ id: 'bank_account' })
  ]
}
