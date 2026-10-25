import types from '~/config/filters/advanced/components/types'
import dates from '~/config/filters/advanced/components/dates'
import identifiers from '~/config/filters/advanced/components/identifiers'
import number_of_records from '~/config/filters/advanced/components/number_of_records'
import group_addresses from '~/config/filters/advanced/components/group/group_addresses'
import group_authorities from '~/config/filters/advanced/components/group/group_authorities'

export default {
  id: 'le_id_',
  title: 'Identifiers',
  icon: '',
  tooltip: 'Filter identifiers',
  badge: {},
  access: {
    disabledForUserStatus: [],
    description: '',
    isShow: true
  },
  modifiers: [],
  children: [
    group_addresses(),
    group_authorities({ id: 'identifier' }),
    dates({ id: '' }),
    identifiers({ id: `` }),
    number_of_records({ id: '' }),
    types({ id: `identifier` })
  ]
}
