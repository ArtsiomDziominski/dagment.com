import components from '~/config/filters/advanced/components/components'
import locations from '~/config/filters/advanced/components/locations'
import types from '~/config/filters/advanced/components/types'
import amounts from '~/config/filters/advanced/components/amounts'
import currencies from '~/config/filters/advanced/components/currencies'
import type from '~/config/filters/advanced/components/types'
import brands from '~/config/filters/advanced/components/brands'
import data from '~/config/filters/advanced/components/data'
import dates from '~/config/filters/advanced/components/dates'
import features from '~/config/filters/advanced/components/features'
import products from '~/config/filters/advanced/components/products'
import measures from '~/config/filters/advanced/components/measures'
import quantity from '~/config/filters/advanced/components/quantity'
import services from '~/config/filters/advanced/components/services'
import specifications from '~/config/filters/advanced/components/specifications'
import address_types from '~/config/filters/advanced/components/address_types'

const id = 'products_and_services'

export default {
  id: 'productsAndServices',
  title: 'Products and Services',
  icon: '',
  tooltip: 'Filter products and services',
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
      tooltip: 'Filter addresses',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: [],
      children: [
        components({ id: `${id}_address` }),
        locations({ id: `${id}_address` }),
        address_types({ id })
      ]
    },
    {
      id: 'amounts',
      title: 'Amounts',
      icon: '',
      tooltip: 'Filter addresses',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: [],
      children: [amounts({ id }), currencies({ id: `${id}_amount` }), type({ id: `${id}_amount` })]
    },
    brands({ id }),
    data({ id: id }),
    dates({ id }),
    {
      id: 'features',
      title: 'Features',
      icon: '',
      tooltip: 'Filter features',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: [],
      children: [features({ id }), types({ id: `${id}_indicator` })]
    },
    products({ id: '' }),
    {
      id: 'quantity',
      title: 'Quantity',
      icon: '',
      tooltip: 'Filter quantity',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: [],
      children: [measures({ id: `${id}_quantity` }), quantity({ id })]
    },
    services({ id: '' }),
    {
      id: 'specifications',
      title: 'Specifications',
      icon: '',
      tooltip: 'Filter specifications',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: [],
      children: [
        measures({ id: `${id}_specification` }),
        specifications({ id }),
        types({ id: `${id}_specification` })
      ]
    }
  ]
}
