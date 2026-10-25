const subFilters = [
  {
    id: 'application_area',
    type: 'select',
    label: 'Application area',
    isSearch: false,
    tooltip: '',
    placeholder: 'Application area',
    multiple: false,
    excludeFromOtherAvailability: false,
    options: [],
    validations: []
  },
  {
    id: 'value',
    type: 'select',
    label: 'Building materials',
    isSearch: false,
    tooltip: '',
    placeholder: 'Building materials',
    multiple: true,
    excludeFromOtherAvailability: false,
    options: [],
    validations: []
  }
]

export default function building_materials(params = { id: '' }) {
  const { id } = params
  const idBuildingMaterials = id ? `${id}_` : ''

  return {
    id: `building_materials`,
    title: 'Building materials',
    icon: '',
    tooltip: '',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: ['availability', 'application_area'],
    children: [
      {
        id: `${idBuildingMaterials}building_materials`,
        title: 'Building materials #1',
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
    ]
  }
}
