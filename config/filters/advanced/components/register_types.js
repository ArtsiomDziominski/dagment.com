import mockFilters from '~/helpers/data/mock/mock-filters'

const subFilters = [
  {
    id: 'value',
    type: 'select',
    label: 'Register types',
    isSearch: false,
    tooltip: '',
    placeholder: 'Register types',
    multiple: true,
    excludeFromOtherAvailability: true,
    options: mockFilters.le_legal_entities.address_types,
    validations: []
  }
]

export default function register_types(params = { id: '' }) {
  const { id } = params
  const idBasis = id ? `${id}_` : ''

  return {
    id: `${idBasis}register_types`,
    title: 'Register types',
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
