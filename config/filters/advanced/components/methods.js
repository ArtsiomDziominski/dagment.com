function subFilters({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'type',
      type: 'select',
      label: `Climate types ${labelPrefix}`,
      isSearch: false,
      tooltip: '',
      placeholder: `Climate types ${labelPrefix}`,
      multiple: false,
      excludeFromOtherAvailability: false,
      options: [],
      validations: []
    },
    {
      id: 'value',
      type: 'select',
      label: `Methods ${labelPrefix}`,
      isSearch: false,
      tooltip: '',
      placeholder: `Methods ${labelPrefix}`,
      multiple: true,
      excludeFromOtherAvailability: false,
      options: [],
      validations: []
    }
  ]
}

export default function methods(params = { id: '' }) {
  const { id } = params
  const idMethods = id ? `${id}_` : ''

  return {
    id: `methods`,
    title: 'Methods',
    icon: '',
    tooltip: '',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: [],
    filters: [
      {
        id: `${idMethods}types`,
        title: 'Methods #1',
        icon: '',
        tooltip: '',
        badge: {},
        access: {
          disabledForUserStatus: [],
          description: '',
          isShow: true
        },
        modifiers: ['availability', 'type'],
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
    ]
  }
}
