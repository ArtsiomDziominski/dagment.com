function subFilters({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'value',
      type: 'select',
      label: `Materials ${labelPrefix}`,
      isSearch: false,
      tooltip: '',
      placeholder: `Materials ${labelPrefix}`,
      multiple: true,
      excludeFromOtherAvailability: true,
      options: [],
      validations: []
    }
  ]
}

export default function materials(params = { id: '' }) {
  const { id } = params
  const idMaterials = id ? `${id}_` : ''

  return {
    id: `${idMaterials}materials`,
    title: 'Materials',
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
        subFilters: subFilters({ labelPrefix: 'to include' })
      },
      {
        id: 'is_not_any_of',
        type: 'availability',
        label: 'Is not any of',
        tooltip: '',
        subFilters: subFilters({ labelPrefix: 'to exclude' })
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
