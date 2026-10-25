import mockFilters from '~/helpers/data/mock/mock-filters'
import dates from '~/config/filters/advanced/components/dates'
import names_1 from '~/config/filters/advanced/components/names_1'
import name_types from '~/config/filters/advanced/components/name_types'

export default {
  id: 'name',
  title: 'Names',
  icon: '',
  tooltip: 'Filter companies by names',
  badge: {},
  access: {
    disabledForUserStatus: [],
    description: '',
    isShow: true
  },
  modifiers: [],
  children: [
    dates({ id: 'name' }),
    names_1(),
    name_types()
  ]
}
