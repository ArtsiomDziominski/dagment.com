import mockFilters from '~/helpers/data/mock/mock-filters'
import dates from '~/config/filters/advanced/components/dates'
import group_features from '~/config/filters/advanced/components/group/group_features'

function subFiltersIndustries({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'value',
      type: 'select',
      label: `Industries ${labelPrefix}`,
      isSearch: false,
      tooltip: 'Select industries',
      placeholder: `Industries ${labelPrefix}`,
      multiple: true,
      excludeFromOtherAvailability: true,
      options: mockFilters.le_legal_entities.industries,
      validations: []
    }
  ]
}

export default {
  id: 'industry',
  title: 'Industries',
  icon: '',
  tooltip: 'Filter companies by industries',
  badge: {},
  access: {
    disabledForUserStatus: [],
    description: '',
    isShow: true
  },
  modifiers: [],
  children: [
    dates({ id: 'industry' }),
    group_features({ id: 'industry' }),
    {
      id: 'industries',
      title: 'Industries',
      icon: '',
      tooltip: 'Industry selection',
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
          tooltip: 'Include specific industries',
          subFilters: subFiltersIndustries({ labelPrefix: 'to include' })
        },
        {
          id: 'is_not_any_of',
          type: 'availability',
          label: 'Is not any of',
          tooltip: 'Exclude specific industries',
          subFilters: subFiltersIndustries({ labelPrefix: 'to exclude' })
        },
        {
          id: 'is_known',
          type: 'availability',
          label: 'Is known',
          tooltip: 'Known industries',
          subFilters: []
        },
        {
          id: 'is_unknown',
          type: 'availability',
          label: 'Is unknown',
          tooltip: 'Unknown industries',
          subFilters: []
        }
      ]
    }
  ]
}
