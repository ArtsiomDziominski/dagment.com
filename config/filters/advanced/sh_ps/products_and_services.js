import components from '~/config/filters/advanced/components/components'
import locations from '~/config/filters/advanced/components/locations'
import types from '~/config/filters/advanced/components/types'
import currencies from '~/config/filters/advanced/components/currencies'
import type from '~/config/filters/advanced/components/types'
import amounts from '~/config/filters/advanced/components/amounts'
import brands from '~/config/filters/advanced/components/brands'
import data from '~/config/filters/advanced/components/data'
import dates from '~/config/filters/advanced/components/dates'
import payment_methods from '~/config/filters/advanced/components/payment_methods'
import statuses from '~/config/filters/advanced/components/statuses'
import documents from '~/config/filters/advanced/sh_ps/documents'
import featuresCategory from '~/config/filters/advanced/sh_ps/features'
import identifiers from '~/config/filters/advanced/sh_ps/identifiers'
import locations_value from '~/config/filters/advanced/components/locations_value'
import number_of_records from '~/config/filters/advanced/sh_ps/number_of_records'
import participants from '~/config/filters/advanced/sh_ps/participants'
import specifications from '~/config/filters/advanced/components/specifications'
import measures from '~/config/filters/advanced/components/measures'
import services from '~/config/filters/advanced/components/services'
import quantity from '~/config/filters/advanced/components/quantity'
import products from '~/config/filters/advanced/components/products'
import address_types from '~/config/filters/advanced/components/address_types'

const id = 'products_and_services'

const amountsStatusesParams = { filterName: 'amount', entity: '', modifiers: ['availability'] }

export default [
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
      components({ id: 'address' }),
      dates({ id: 'address' }),
      locations({ id: 'address' }),
      address_types({ id: '' })
    ]
  },
  {
    id: 'amounts',
    title: 'Amounts',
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
      amounts({ id }),
      currencies({ id: 'amount' }),
      data({ id: 'amount' }),
      dates({ id: 'amount' }),
      payment_methods({ id: 'amount' }),
      statuses(amountsStatusesParams),
      type({ id: 'amount' })
    ]
  },
  brands({ id }),
  data({ id }),
  {
    id: `data_source`,
    title: 'Data Source',
    icon: '',
    tooltip: 'Filter transactions by data source',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: false
    },
    modifiers: ['availability'],
    children: [locations_value({ id: 'data_source' })]
  },
  dates({ id: '' }),
  // documents({ id: '' }),
  featuresCategory({ id: '' }),
  identifiers,
  number_of_records,
  participants,
  products({ id: '' }),
  {
    id: 'quantity',
    title: 'Quantity',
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
      measures({ id: 'products_and_services_quantity' }),
      quantity({ id: 'products_and_services' })
    ]
  },
  services({ id: '' }),
  {
    id: 'specification',
    title: 'Specifications',
    icon: '',
    tooltip: 'Filter transactions by specifications',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: [],
    children: [
      data({ id: 'specification' }),
      dates({ id: 'specification' }),
      measures({ id: 'specification' }),
      specifications({ id: '' }),
      types({ id: 'specification' })
    ]
  },
  {
    id: 'status',
    title: 'Statuses',
    icon: '',
    tooltip: 'Filter transactions by statuses',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: ['availability'],
    children: [
      data({ id: 'status' }),
      dates({ id: 'status' }),
      statuses({ filterName: '', entity: '' })
    ]
  }
]
