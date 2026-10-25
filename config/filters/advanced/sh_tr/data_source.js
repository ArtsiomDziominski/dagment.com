import locations from '~/config/filters/advanced/components/locations'

export default {
  id: 'data_source',
  title: 'Data Source',
  icon: '',
  tooltip: 'Filter transactions by data source',
  badge: {},
  access: {
    disabledForUserStatus: [],
    description: '',
    isShow: false
  },
  modifiers: [],
  children: [
    locations({ id: 'data_source' })
  ]
}
