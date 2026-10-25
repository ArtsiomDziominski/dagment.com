import mockFilters from '~/helpers/data/mock/mock-filters'

function subFilters({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'value',
      type: 'select',
      label: `Payment methods ${labelPrefix}`,
      isSearch: true,
      tooltip: '',
      placeholder: `Payment methods ${labelPrefix}`,
      multiple: true,
      excludeFromOtherAvailability: true,
      options: mockFilters.le_legal_entities.amount_payment_methods || [
        {
          id: 'cash',
          name: 'Cash'
        },
        {
          id: 'bank_transfer',
          name: 'Bank Transfer'
        },
        {
          id: 'credit_card',
          name: 'Credit Card'
        },
        {
          id: 'check',
          name: 'Check'
        },
        {
          id: 'wire_transfer',
          name: 'Wire Transfer'
        }
      ],
      validations: []
    }
  ]
}

export default function payment_methods(params = { id: '' }) {
  const { id } = params
  const idPaymentMethods = id ? `${id}_` : ''

  return {
    id: `${idPaymentMethods}payment_methods`,
    title: 'Payment methods',
    icon: '',
    tooltip: '',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: ['availability'],
    filters: [
      {
        id: 'is_any_of',
        type: 'availability',
        label: 'Is any of',
        tooltip: '',
        subFilters: subFilters({ labelPrefix: 'to include' })
      },
      {
        id: 'is_not_any_of',
        type: 'availability',
        label: 'Is not any of',
        tooltip: '',
        subFilters: subFilters({ labelPrefix: 'to exclude' })
      },
      {
        id: 'is_known',
        type: 'availability',
        label: 'Is known',
        tooltip: '',
        subFilters: []
      },
      {
        id: 'is_unknown',
        type: 'availability',
        label: 'Is unknown',
        tooltip: '',
        subFilters: []
      }
    ]
  }
}
