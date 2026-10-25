import type from '~/config/filters/advanced/components/types'
import amounts from '~/config/filters/advanced/components/amounts'
import currencies from '~/config/filters/advanced/components/currencies'
import payment_methods from '~/config/filters/advanced/components/payment_methods'
import data from '~/config/filters/advanced/components/data'
import dates from '~/config/filters/advanced/components/dates'
import amount_statuses from '~/config/filters/advanced/components/amount_statuses'

const id = 'amount'

export default {
  id: 'amount',
  title: 'Amounts',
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
    amounts({ id: '' }),
    currencies({ id }),
    data({ id }),
    dates({ id }),
    payment_methods({ id }),
    amount_statuses({ id: '' }),
    type({ id })
  ]
}
