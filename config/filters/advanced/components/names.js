import mockFilters from '~/helpers/data/mock/mock-filters'
import advancedFields from '~/config/filters/advanced/fields/advancedFields'

function subFiltersParticipantNames({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'type',
      type: 'select',
      label: `Name types ${labelPrefix}`,
      isSearch: true,
      tooltip: '',
      placeholder: `Name types ${labelPrefix}`,
      excludeFromOtherAvailability: true,
      options: mockFilters.le_legal_entities.participant_name_types,
      validations: []
    },
    ...advancedFields.startsWith,
    ...advancedFields.inputValue
  ]
}

function subFiltersParticipantNameTypes({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'value',
      type: 'select',
      label: `Name types ${labelPrefix}`,
      isSearch: false,
      tooltip: '',
      placeholder: `Name types ${labelPrefix}`,
      multiple: true,
      options: mockFilters.le_legal_entities.participant_name_types,
      validations: []
    }
  ]
}

export default function names(params = { id: '' }) {
  const { id } = params
  const idNames = id ? `${id}_` : ''

  return {
    id: 'names',
    title: 'Names',
    icon: '',
    tooltip: '',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: [],
    children: [
      {
        id: `${idNames}names`,
        title: 'Name #1',
        icon: '',
        tooltip: '',
        badge: {},
        access: {
          disabledForUserStatus: [],
          description: '',
          isShow: true
        },
        modifiers: ['availability', 'accuracy', 'type'],
        filters: [
          {
            id: 'is_any_of',
            type: 'availability',
            label: 'Is any of',
            tooltip: '',
            subFilters: subFiltersParticipantNames({ labelPrefix: 'to include' })
          },
          {
            id: 'is_not_any_of',
            type: 'availability',
            label: 'Is not any of',
            tooltip: '',
            subFilters: subFiltersParticipantNames({ labelPrefix: 'to exclude' })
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
      },
      {
        id: `${idNames}name_types`,
        title: 'Types',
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
            subFilters: subFiltersParticipantNameTypes({ labelPrefix: 'to include' })
          },
          {
            id: 'is_not_any_of',
            type: 'availability',
            label: 'Is not any of',
            tooltip: '',
            subFilters: subFiltersParticipantNameTypes({ labelPrefix: 'to exclude' })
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
