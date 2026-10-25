import mockFilters from '~/helpers/data/mock/mock-filters'

function subFiltersParticipantNationalities({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'value',
      type: 'select',
      label: `Nationalities ${labelPrefix}`,
      isSearch: false,
      tooltip: '',
      placeholder: `Nationalities ${labelPrefix}`,
      multiple: true,
      options: mockFilters.le_legal_entities.participant_nationalities,
      validations: []
    }
  ]
}

export default function nationalities(params = { id: '' }) {
  const { id } = params
  const idParticipant = id ? `${id}_` : ''

  return {
    id: `${idParticipant}nationalities`,
    title: 'Nationalities',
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
        subFilters: subFiltersParticipantNationalities({ labelPrefix: 'to include' })
      },
      {
        id: 'is_not_any_of',
        type: 'availability',
        label: 'Is not any of',
        tooltip: '',
        subFilters: subFiltersParticipantNationalities({ labelPrefix: 'to exclude' })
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
