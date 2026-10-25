import mockFilters from '~/helpers/data/mock/mock-filters'

function subFiltersParticipantPositions({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'value',
      type: 'select',
      label: `Positions ${labelPrefix}`,
      isSearch: false,
      tooltip: '',
      placeholder: `Positions ${labelPrefix}`,
      multiple: true,
      options: mockFilters.le_legal_entities.participant_positions,
      validations: []
    }
  ]
}

export default function positions(params = { id: '' }) {
  const { id } = params
  const idPositions = id ? `${id}_` : ''

  return {
    id: `${idPositions}positions`,
    title: 'Positions',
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
        subFilters: subFiltersParticipantPositions({ labelPrefix: 'to include' })
      },
      {
        id: 'is_not_any_of',
        type: 'availability',
        label: 'Is not any of',
        tooltip: '',
        subFilters: subFiltersParticipantPositions({ labelPrefix: 'to exclude' })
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
