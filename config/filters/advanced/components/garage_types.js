const subFilters = [
  {
    id: 'value',
    type: 'select',
    label: 'Garage types',
    isSearch: false,
    tooltip: '',
    placeholder: 'Garage types',
    multiple: true,
    excludeFromOtherAvailability: true,
    options: [],
    validations: []
  }
]

export default function garage_types(params = { id: '' }) {
  const { id } = params
  const idGarageTypes = id ? `${id}_` : ''

  return {
    id: `${idGarageTypes}garage_types`,
    title: 'Garage types',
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
