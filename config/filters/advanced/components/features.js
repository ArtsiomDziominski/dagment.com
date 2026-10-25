import mockFilters from '~/helpers/data/mock/mock-filters'
import advancedFields from '~/config/filters/advanced/fields/advancedFields'

function subFiltersFeatures({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'type',
      type: 'select',
      label: `Features ${labelPrefix}`,
      isSearch: false,
      tooltip: '',
      placeholder: `Features ${labelPrefix}`,
      options: mockFilters.le_legal_entities.indicator_types || [],
      validations: []
    },
    ...advancedFields.currentAndHistorical,
    ...advancedFields.fieldYesNo
  ]
}

export default function features(params = {}) {
  const { id } = params
  const idFeatures = id ? `${id}_` : ''

  return {
    id: 'features',
    title: 'Features',
    icon: '',
    tooltip: 'Filter by features',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: ['availability', 'accuracy', 'type'],
    children: [
      {
        id: `${idFeatures}indicators`,
        title: 'Feature #1',
        icon: '',
        tooltip: '',
        badge: {},
        access: {
          disabledForUserStatus: [],
          description: '',
          isShow: true
        },
        modifiers: ['availability', 'is_current', 'type'],
        filters: [
          {
            id: 'is_any_of',
            type: 'availability',
            label: 'Is any of',
            tooltip: '',
            subFilters: subFiltersFeatures({ labelPrefix: 'to include' }),
          },
          {
            id: 'is_not_any_of',
            type: 'availability',
            label: 'Is not any of',
            tooltip: '',
            subFilters: subFiltersFeatures({ labelPrefix: 'to exclude' })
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
