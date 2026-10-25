function subFilters({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'application_area',
      type: 'select',
      label: `Application area ${labelPrefix}`,
      isSearch: false,
      tooltip: '',
      placeholder: `Application area ${labelPrefix}`,
      multiple: false,
      excludeFromOtherAvailability: false,
      options: [],
      validations: []
    },
    {
      id: 'value',
      type: 'select',
      label: `Colours ${labelPrefix}`,
      isSearch: false,
      tooltip: '',
      placeholder: `Colours ${labelPrefix}`,
      multiple: true,
      excludeFromOtherAvailability: false,
      options: [],
      validations: []
    }
  ]
}

export default function colours(params = { id: '' }) {
  const { id } = params
  const idColours = id ? `${id}_` : ''

  return {
    id: `colours`,
    title: 'Colours',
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
        id: `colours`,
        title: 'Colours #1',
        icon: '',
        tooltip: '',
        badge: {},
        access: {
          disabledForUserStatus: [],
          description: '',
          isShow: true
        },
        modifiers: ['availability', 'application_area'],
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
