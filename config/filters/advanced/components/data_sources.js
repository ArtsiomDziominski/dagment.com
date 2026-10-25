import locations from '~/config/filters/advanced/components/locations'

export default {
  id: 'data_source',
  title: 'Data sources',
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
    locations({ id: 'data_source' })
  ]
}
