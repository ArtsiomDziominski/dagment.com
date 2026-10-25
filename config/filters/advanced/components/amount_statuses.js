import mockFilters from '~/helpers/data/mock/mock-filters'

function subFiltersDefault({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'value',
      type: 'select',
      label: `Statuses ${labelPrefix}`,
      isSearch: false,
      tooltip: '',
      placeholder: `Statuses ${labelPrefix}`,
      multiple: true,
      excludeFromOtherAvailability: true,
      options: mockFilters.le_legal_entities.participant_specification_measures,
      validations: []
    }
  ]
}

export default function amount_statuses(payload = {}) {
  const { id } = payload
  const idStatuses = id ? `${id}_` : ''

  const modifiersDefault = ['availability', 'is_current']

  return {
    id: `${idStatuses}amount_statuses`,
    title: 'Statuses',
    icon: '',
    tooltip: '',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: modifiersDefault,
    filters: [
      {
        id: 'is_any_of',
        type: 'availability',
        label: 'Is any of',
        tooltip: '',
        subFilters: subFiltersDefault({ labelPrefix: 'to include' })
      },
      {
        id: 'is_not_any_of',
        type: 'availability',
        label: 'Is not any of',
        tooltip: '',
        subFilters: subFiltersDefault({ labelPrefix: 'to exclude' })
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
