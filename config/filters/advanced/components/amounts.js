import mockFilters from '~/helpers/data/mock/mock-filters'

function subFiltersAmounts({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'type',
      type: 'select',
      label: `Amount types ${labelPrefix}`,
      isSearch: true,
      tooltip: '',
      placeholder: `Amount types ${labelPrefix}`,
      multiple: false,
      options: mockFilters.le_legal_entities.amount_types || [
        {
          id: 'fixed',
          name: 'Fixed'
        },
        {
          id: 'variable',
          name: 'Variable'
        },
        {
          id: 'recurring',
          name: 'Recurring'
        },
        {
          id: 'one_time',
          name: 'One Time'
        }
      ],
      validations: []
    },
    {
      id: 'currency',
      type: 'select',
      label: `Currencies ${labelPrefix}`,
      isSearch: true,
      tooltip: '',
      placeholder: `Currencies ${labelPrefix}`,
      multiple: false,
      options: mockFilters.le_legal_entities.amount_currencies || [
        {
          id: 'USD',
          name: 'US Dollar'
        },
        {
          id: 'EUR',
          name: 'Euro'
        },
        {
          id: 'GBP',
          name: 'British Pound'
        },
        {
          id: 'BYN',
          name: 'Belarusian Ruble'
        }
      ],
      validations: []
    },
    {
      id: 'payment_method',
      type: 'select',
      label: `Payment methods ${labelPrefix}`,
      isSearch: true,
      tooltip: '',
      placeholder: `Payment methods ${labelPrefix}`,
      multiple: false,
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
    },
    {
      id: 'amount_status',
      type: 'select',
      label: `Statuses ${labelPrefix}`,
      isSearch: true,
      tooltip: '',
      placeholder: `Statuses ${labelPrefix}`,
      multiple: false,
      options: mockFilters.le_legal_entities.amount_statuses || [
        {
          id: 'pending',
          name: 'Pending'
        },
        {
          id: 'paid',
          name: 'Paid'
        },
        {
          id: 'overdue',
          name: 'Overdue'
        },
        {
          id: 'cancelled',
          name: 'Cancelled'
        },
        {
          id: 'refunded',
          name: 'Refunded'
        }
      ],
      validations: []
    },
    [
      {
        id: ':from',
        type: 'input',
        label: 'From',
        tooltip: '',
        placeholder: 'From',
        inputType: 'number',
        step: 0.01,
        validations: []
      },
      {
        id: ':to',
        type: 'input',
        label: 'To',
        tooltip: '',
        placeholder: 'To',
        inputType: 'number',
        step: 0.01,
        validations: []
      }
    ]
  ]
}


export default function amounts(params = { id: '' }) {
  const { id } = params
  const idAmounts = id ? `${id}_` : ''

  return {
    id: `${idAmounts}amounts`,
    title: 'Amounts',
    icon: '',
    tooltip: '',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: ['availability', 'type', 'currency', 'payment_method', 'amount_status'],
    filters: [
      {
        id: 'is_any_of',
        type: 'availability',
        label: 'Is any of',
        tooltip: '',
        subFilters: subFiltersAmounts({ labelPrefix: 'to include' })
      },
      {
        id: 'is_not_any_of',
        type: 'availability',
        label: 'Is not any of',
        tooltip: '',
        subFilters: subFiltersAmounts({ labelPrefix: 'to exclude' })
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
