import mockFilters from '~/helpers/data/mock/mock-filters'
import advancedFields from '~/config/filters/advanced/fields/advancedFields'
import dates from '~/config/filters/advanced/components/dates'

function subFiltersEmployees({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: '',
      type: 'select',
      label: 'Approximate number',
      isSearch: true,
      placeholder: 'Approximate number',
      options: mockFilters.le_legal_entities.employees_approximate_number,
      validations: []
    },
    ...advancedFields.currentAndHistorical,
    {
      id: 'value',
      type: 'select',
      label: `Approximate numbers ${labelPrefix}`,
      isSearch: true,
      placeholder: `Approximate numbers ${labelPrefix}`,
      multiple: true,
      excludeFromOtherAvailability: false,
      options: mockFilters.le_legal_entities.employees_number,
      validations: []
    },
    [
      {
        id: ':from',
        type: 'input',
        label: 'From',
        isSearch: true,
        tooltip: '',
        placeholder: 'From',
        options: mockFilters.le_legal_entities.employees_number,
        validations: []
      },
      {
        id: ':to',
        type: 'input',
        label: 'To',
        isSearch: true,
        tooltip: '',
        placeholder: 'To',
        options: mockFilters.le_legal_entities.employees_number,
        validations: []
      }
    ]
  ]
}

export default {
  id: 'employees_number',
  title: 'Employees',
  icon: '',
  tooltip: 'Filter companies by employee count',
  badge: {},
  access: {
    disabledForUserStatus: [],
    description: '',
    isShow: true
  },
  modifiers: [],
  children: [
    dates({ id: 'employees_number' }),
    {
      id: 'employees_number',
      title: 'Employees',
      icon: '',
      tooltip: 'Filter by employee count',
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
          tooltip: 'Include specific employee counts',
          subFilters: subFiltersEmployees({ labelPrefix: 'to include' })
        },
        {
          id: 'is_not_any_of',
          type: 'availability',
          label: 'Is not any of',
          tooltip: 'Exclude specific employee counts',
          subFilters: subFiltersEmployees({ labelPrefix: 'to exclude' })
        },
        {
          id: 'is_known',
          type: 'availability',
          label: 'Is known',
          tooltip: 'Known employee counts',
          subFilters: []
        },
        {
          id: 'is_unknown',
          type: 'availability',
          label: 'Is unknown',
          tooltip: 'Unknown employee counts',
          subFilters: []
        }
      ]
    }
  ]
}

