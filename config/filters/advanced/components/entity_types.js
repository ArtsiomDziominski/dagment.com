import mockFilters from '~/helpers/data/mock/mock-filters'

function subFiltersParticipantEntityTypes({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'value',
      type: 'select',
      label: `Entity types ${labelPrefix}`,
      isSearch: false,
      tooltip: '',
      placeholder: `Entity types ${labelPrefix}`,
      multiple: true,
      options: mockFilters.le_legal_entities.participant_entity_types,
      validations: []
    }
  ]
}

export default function entity_types(params = { id: '' }) {
  const { id } = params
  const idEntityTypes = id ? `${id}_` : ''

  return {
    id: `${idEntityTypes}entity_types`,
    title: 'Legal entity types',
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
        subFilters: subFiltersParticipantEntityTypes({ labelPrefix: 'to include' })
      },
      {
        id: 'is_not_any_of',
        type: 'availability',
        label: 'Is not any of',
        tooltip: '',
        subFilters: subFiltersParticipantEntityTypes({ labelPrefix: 'to exclude' })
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
