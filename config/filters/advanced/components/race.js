import mockFilters from '~/helpers/data/mock/mock-filters'

function subFiltersParticipantRace({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'value',
      type: 'select',
      label: `Race ${labelPrefix}`,
      isSearch: false,
      tooltip: '',
      placeholder: `Race ${labelPrefix}`,
      multiple: true,
      options: mockFilters.le_legal_entities.participant_race,
      validations: []
    }
  ]
}

export default function race(params = { id: '' }) {
  const { id } = params
  const idRace = id ? `${id}_` : ''

  return {
    id: `${idRace}race`,
    title: 'Race',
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
        subFilters: subFiltersParticipantRace({ labelPrefix: 'to include' })
      },
      {
        id: 'is_not_any_of',
        type: 'availability',
        label: 'Is not any of',
        tooltip: '',
        subFilters: subFiltersParticipantRace({ labelPrefix: 'to exclude' })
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
