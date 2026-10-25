import mockFilters from '~/helpers/data/mock/mock-filters'

function subFiltersParticipantMatchingLevels({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'value',
      type: 'select',
      label: `Levels ${labelPrefix}`,
      isSearch: false,
      tooltip: '',
      placeholder: `Levels ${labelPrefix}`,
      multiple: true,
      options: mockFilters.le_legal_entities.participant_matching_levels,
      validations: []
    }
  ]
}

export default function matching_levels(params = { id: '' }) {
  const { id } = params
  const idIdentifiers = id ? `${id}_` : ''

  return {
    id: `${idIdentifiers}matching_levels`,
    title: 'Matching levels',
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
        subFilters: subFiltersParticipantMatchingLevels({ labelPrefix: 'to include' })
      },
      {
        id: 'is_not_any_of',
        type: 'availability',
        label: 'Is not any of',
        tooltip: '',
        subFilters: subFiltersParticipantMatchingLevels({ labelPrefix: 'to exclude' })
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
