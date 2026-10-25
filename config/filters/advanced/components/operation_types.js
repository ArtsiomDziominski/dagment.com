import mockFilters from '~/helpers/data/mock/mock-filters'

const subFilters = [
  {
    id: 'value',
    type: 'select',
    label: 'Operation types',
    isSearch: false,
    tooltip: '',
    placeholder: 'Operation types',
    multiple: true,
    excludeFromOtherAvailability: false,
    options: mockFilters.le_legal_entities.address_types,
    validations: []
  }
]

export default function operation_types(params = { id: '' }) {
  const { id } = params
  const idOperationTypes = id ? `${id}_` : ''

  return {
    id: `${idOperationTypes}operation_types`,
    title: 'Operation types',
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
