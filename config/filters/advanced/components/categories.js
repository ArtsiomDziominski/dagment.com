const subFiltersCategories = [
  {
    id: 'value',
    type: 'select',
    label: 'Inspection categories',
    isSearch: false,
    tooltip: '',
    placeholder: 'Inspection categories',
    multiple: true,
    excludeFromOtherAvailability: true,
    options: [],
    validations: []
  }
]

export default function categories(params = { id: '' }) {
  const { id } = params
  const idShare = id ? `${id}_` : ''

  return {
    id: `${idShare}categories`,
    title: 'Categories',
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
        subFilters: subFiltersCategories
      },
      {
        id: 'is_not_any_of',
        type: 'availability',
        label: 'Is not any of',
        tooltip: '',
        subFilters: subFiltersCategories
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
