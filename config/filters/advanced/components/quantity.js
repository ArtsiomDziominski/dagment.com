import mockFilters from '~/helpers/data/mock/mock-filters'

const subFilters = [
  {
    id: 'measure',
    type: 'select',
    label: 'Measures',
    isSearch: false,
    tooltip: '',
    placeholder: 'Measures',
    multiple: false,
    options: mockFilters.le_legal_entities.participant_specification_measures,
    validations: []
  },
  [
    {
      id: ':from',
      type: 'input',
      label: 'From',
      tooltip: '',
      placeholder: 'From',
      validations: []
    },
    {
      id: ':to',
      type: 'input',
      label: 'To',
      tooltip: '',
      placeholder: 'To',
      validations: []
    }
  ]
]

export default function quantity(params = { id: '' }) {
  const { id } = params
  const idQuantity = id ? `${id}_` : ''

  return {
    id: `${idQuantity}quantity`,
    title: 'Quantity',
    icon: '',
    tooltip: '',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: ['availability', 'measure'],
    filters: [
      {
        id: 'is_any_of',
        type: 'availability',
        label: 'Is any of',
        tooltip: '',
        subFilters
      },
      {
        id: 'is_not_any_of',
        type: 'availability',
        label: 'Is not any of',
        tooltip: '',
        subFilters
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
