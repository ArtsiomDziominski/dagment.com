import features from '~/config/filters/advanced/components/features'
import data from '~/config/filters/advanced/components/data'
import dates from '~/config/filters/advanced/components/dates'
import indicator_types from '~/config/filters/advanced/components/indicator_types'

export default {
  id: 'features',
  title: 'Features',
  icon: '',
  tooltip: 'Filter transactions by features',
  badge: {},
  access: {
    disabledForUserStatus: [],
    description: '',
    isShow: true
  },
  modifiers: [],
  children: [
    data({ id: 'indicator' }),
    dates({ id: 'indicator' }),
    features({ id: '' }),
    indicator_types({ id: `` })
  ]
}

