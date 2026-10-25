const subFilters = [
  {
    id: 'value',
    type: 'select',
    label: 'Building conditions',
    isSearch: false,
    tooltip: '',
    placeholder: 'Building conditions',
    multiple: true,
    excludeFromOtherAvailability: true,
    options: [],
    validations: []
  }
]

export default function building_condition_types(params = { id: '' }) {
  const { id } = params
  const idBuildingConditions = id ? `${id}_` : ''

  return {
    id: `${idBuildingConditions}building_condition_types`,
    title: 'Building conditions',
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
