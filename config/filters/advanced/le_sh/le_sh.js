import amount_of_capital from '~/config/filters/advanced/components/amount_of_capital'
import amount_of_shares from '~/config/filters/advanced/components/amount_of_shares'
import classes from '~/config/filters/advanced/components/classes'
import currencies from '~/config/filters/advanced/components/currencies'
import kinds from '~/config/filters/advanced/components/kinds'
import number_of_records from '~/config/filters/advanced/components/number_of_records'
import par_value from '~/config/filters/advanced/components/par_value'
import types from '~/config/filters/advanced/components/types'

export default {
  id: 'le_sh_',
  title: 'Capital',
  icon: '',
  expandedByDefault: true,
  tooltip: {
    legal_entity: 'Capital for filtering',
    default: ''
  },
  badge: {},
  access: {
    disabledForUserStatus: ['notReg'],
    description: 'Available only for registered users',
    isShow: true,
    entities: ['le_legal_entities']
  },
  children: [
    amount_of_capital({ id: '' }),
    amount_of_shares({ id: '' }),
    classes({ id: 'share' }),
    currencies({ id: 'share' }),
    kinds({ id: 'share' }),
    number_of_records({ id: '' }),
    par_value({ id: 'share' }),
    types({ id: 'share' })
  ]
}
