import mockFilters from '~/helpers/data/mock/mock-filters'

function subFiltersParticipantRoles({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'value',
      type: 'select',
      label: `Roles ${labelPrefix}`,
      isSearch: false,
      tooltip: '',
      placeholder: `Roles ${labelPrefix}`,
      multiple: true,
      excludeFromOtherAvailability: false,
      options: mockFilters.le_legal_entities.participant_roles,
      validations: []
    }
  ]
}

export default function roles(params = { id: '' }) {
  const { id } = params
  const idRoles = id ? `${id}_` : ''

  return {
    id: `${idRoles}roles`,
    title: 'Roles',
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
        subFilters: subFiltersParticipantRoles({ labelPrefix: 'to include' })
      },
      {
        id: 'is_not_any_of',
        type: 'availability',
        label: 'Is not any of',
        tooltip: '',
        subFilters: subFiltersParticipantRoles({ labelPrefix: 'to exclude' })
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
