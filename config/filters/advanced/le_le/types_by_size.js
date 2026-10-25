import mockFilters from '~/helpers/data/mock/mock-filters'
import advancedFields from '~/config/filters/advanced/fields/advancedFields'
import dates from '~/config/filters/advanced/components/dates'

function subFiltersSizes({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'value',
      type: 'select',
      label: `Sizes ${labelPrefix}`,
      isSearch: false,
      tooltip: 'Select sizes',
      placeholder: `Sizes ${labelPrefix}`,
      multiple: true,
      excludeFromOtherAvailability: true,
      options: mockFilters.le_legal_entities.types_by_size,
      validations: []
    },
    ...advancedFields.currentAndHistorical
  ]
}

export default {
  id: 'types_by_size',
  title: 'Sizes',
  icon: '',
  tooltip: 'Filter companies by size',
  badge: {},
  access: {
    disabledForUserStatus: [],
    description: '',
    isShow: true
  },
  modifiers: [],
  children: [
    dates({ id: 'types_by_size'}),
    {
      id: 'types_by_size',
      title: 'Sizes',
      icon: '',
      tooltip: 'Size selection',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: ['availability', 'is_current'],
      filters: [
        {
          id: 'is_any_of',
          type: 'availability',
          label: 'Is any of',
          tooltip: 'Include specific sizes',
          subFilters: subFiltersSizes({ labelPrefix: 'to include' })
        },
        {
          id: 'is_not_any_of',
          type: 'availability',
          label: 'Is not any of',
          tooltip: 'Exclude specific sizes',
          subFilters: subFiltersSizes({ labelPrefix: 'to exclude' })
        },
        {
          id: 'is_known',
          type: 'availability',
          label: 'Is known',
          tooltip: 'Known sizes',
          subFilters: []
        },
        {
          id: 'is_unknown',
          type: 'availability',
          label: 'Is unknown',
          tooltip: 'Unknown sizes',
          subFilters: []
        }
      ]
    }
  ]
}
