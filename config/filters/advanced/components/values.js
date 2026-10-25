import mockFilters from '~/helpers/data/mock/mock-filters'
import advancedFields from '~/config/filters/advanced/fields/advancedFields'

const subFiltersDates = [
  {
    id: 'type',
    type: 'select',
    label: 'Lines',
    isSearch: false,
    tooltip: '',
    placeholder: 'Lines',
    multiple: false,
    excludeFromOtherAvailability: true,
    options: mockFilters.le_legal_entities.transaction_date_types || [],
    validations: []
  },
  {
    id: 'type',
    type: 'select',
    label: 'Measures',
    isSearch: false,
    tooltip: '',
    placeholder: 'Measures',
    multiple: false,
    options: mockFilters.le_legal_entities.transaction_date_types || [],
    validations: []
  },
  {
    id: 'type',
    type: 'select',
    label: 'Currencies',
    isSearch: false,
    tooltip: '',
    placeholder: 'Currencies',
    multiple: false,
    options: mockFilters.le_legal_entities.transaction_date_types || [],
    validations: []
  },
  [
    {
      id: ':from',
      type: 'input',
      label: 'From',
      placeholder: 'From'
    },
    {
      id: ':to',
      type: 'input',
      label: 'To',
      placeholder: 'To'
    }
  ]
]

export default function values(params = { id: '' }) {
  const { id } = params
  const idDates = id ? `${id}_` : ''

  return {
    id: 'values',
    title: 'Values',
    icon: '',
    tooltip: 'Filter values',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: [],
    children: [
      {
        id: 'values',
        title: 'Values',
        icon: '',
        tooltip: '',
        badge: {},
        access: {
          disabledForUserStatus: [],
          description: '',
          isShow: true
        },
        children: [
          {
            id: `${idDates}values`,
            title: 'Values #1',
            icon: '',
            tooltip: '',
            badge: {},
            access: {
              disabledForUserStatus: [],
              description: '',
              isShow: true
            },
            modifiers: ['availability', 'currency', 'measure', 'accounting_line'],
            filters: [
              {
                id: 'is_any_of',
                type: 'availability',
                label: 'Is any of',
                tooltip: '',
                subFilters: subFiltersDates
              },
              {
                id: 'is_not_any_of',
                type: 'availability',
                label: 'Is not any of',
                tooltip: '',
                subFilters: subFiltersDates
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
        ]
      }
    ]
  }
}
