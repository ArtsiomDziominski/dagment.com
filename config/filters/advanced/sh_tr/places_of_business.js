import components from '~/config/filters/advanced/components/components'
import locations from '~/config/filters/advanced/components/locations'
import types from '~/config/filters/advanced/components/types'
import date from '~/config/filters/advanced/components/data'

const id = 'place_of_business'
const entity = 'address'

export default {
  id,
  title: 'Places of Business',
  icon: '',
  tooltip: 'Filter transactions by places of business',
  badge: {},
  access: {
    disabledForUserStatus: [],
    description: '',
    isShow: true
  },
  modifiers: [],
  children: [
    {
      id: 'addresses',
      title: 'Addresses',
      icon: '',
      tooltip: 'Filter transactions by addresses',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: [],
      children: [
        components({ id: `${id}_${entity}` }),
        locations({ id: `${id}_${entity}` }),
        types({ id: `${id}_${entity}` })
      ]
    },
    date({ id: `${id}_${entity}` })
  ]
}
