import mockFilters from '~/helpers/data/mock/mock-filters'
import advancedFields from '~/config/filters/advanced/fields/advancedFields'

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
    },
    ...advancedFields.currentAndHistorical
  ]
}

export default function statuses(params = {}) {
  const { filterName, entity, modifiers, subFilters } = params
  const nameId = filterName ? `${filterName}_` : ''
  const entityId = entity ? `${entity}_` : ''

  const modifiersDefault = ['availability', 'is_current']

  return {
    id: `${nameId}${entityId}statuses`,
    title: 'Statuses',
    icon: '',
    tooltip: '',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: modifiers && modifiers.length ? modifiers : modifiersDefault,
    filters: [
      {
        id: 'is_any_of',
        type: 'availability',
        label: 'Is any of',
        tooltip: '',
        subFilters: subFilters && subFilters.length ? subFilters : subFiltersDefault({ labelPrefix: 'to include' })
      },
      {
        id: 'is_not_any_of',
        type: 'availability',
        label: 'Is not any of',
        tooltip: '',
        subFilters: subFilters && subFilters.length ? subFilters : subFiltersDefault({ labelPrefix: 'to exclude' })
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
