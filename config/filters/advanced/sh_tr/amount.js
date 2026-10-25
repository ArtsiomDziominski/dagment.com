import mockFilters from '~/helpers/data/mock/mock-filters'
import advancedFields from '~/config/filters/advanced/fields/advancedFields'
import type from '~/config/filters/advanced/components/types'
import amounts from '~/config/filters/advanced/components/amounts'
import currencies from '~/config/filters/advanced/components/currencies'
import payment_methods from '~/config/filters/advanced/components/payment_methods'
import data from '~/config/filters/advanced/components/data'
import dates from '~/config/filters/advanced/components/dates'
import statuses from '~/config/filters/advanced/components/statuses'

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
    statuses({ filterName: id, entity: '' }),
    type({ id })
  ]
}
