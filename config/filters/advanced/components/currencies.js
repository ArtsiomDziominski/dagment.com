import mockFilters from '~/helpers/data/mock/mock-filters'

function subFiltersAmountCurrencies({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'value',
      type: 'select',
      label: `Currencies ${labelPrefix}`,
      isSearch: true,
      tooltip: '',
      placeholder: `Currencies ${labelPrefix}`,
      multiple: true,
      excludeFromOtherAvailability: true,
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
    }
  ]
}

export default function currencies(params = { id: '' }) {
  const { id } = params
  const idCurrencies = id ? `${id}_` : ''

  return {
    id: `${idCurrencies}currencies`,
    title: 'Currencies',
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
        subFilters: subFiltersAmountCurrencies({ labelPrefix: 'to include' })
      },
      {
        id: 'is_not_any_of',
        type: 'availability',
        label: 'Is not any of',
        tooltip: '',
        subFilters: subFiltersAmountCurrencies({ labelPrefix: 'to exclude' })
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
