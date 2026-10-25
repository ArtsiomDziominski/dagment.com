import mockFilters from '~/helpers/data/mock/mock-filters'

const subFiltersParticipantGenders = [
  {
    id: 'value',
    type: 'select',
    label: 'Genders',
    isSearch: false,
    tooltip: '',
    placeholder: 'Genders',
    multiple: true,
    options: mockFilters.le_legal_entities.participant_genders,
    validations: []
  }
]

export default function genders(params = { id: '' }) {
  const { id } = params
  const idGenders = id ? `${id}_` : ''

  return {
    id: `${idGenders}genders`,
    title: 'Genders',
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
        subFilters: subFiltersParticipantGenders
      },
      {
        id: 'is_not_any_of',
        type: 'availability',
        label: 'Is not any of',
        tooltip: '',
        subFilters: subFiltersParticipantGenders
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
