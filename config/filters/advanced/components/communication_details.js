import advancedFields from "~/config/filters/advanced/fields/advancedFields"

function subFilters({ labelPrefix } = { labelPrefix: '' }) {
  return [
    ...advancedFields.startsWith,
    ...advancedFields.inputValue
  ]
}

export default function communication_details(params = { id: '' }) {
  const { id } = params
  const idCommunicationSystems = id ? `${id}_` : ''

  return {
    id: `${idCommunicationSystems}communication_details`,
    title: 'Communication systems',
    icon: '',
    tooltip: '',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: ['availability', 'accuracy'],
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
