import mockFilters from '~/helpers/data/mock/mock-filters'
import advancedFields from '~/config/filters/advanced/fields/advancedFields'

function subFiltersEmployeesDates({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'type',
      type: 'select',
      label: `Date types ${labelPrefix}`,
      isSearch: true,
      tooltip: 'Select date types',
      placeholder: `Date types ${labelPrefix}`,
      options: mockFilters.le_legal_entities.employees_number_date_types,
      validations: []
    },
    ...advancedFields.datepickerWithSelect
  ]
}

function subFiltersEmployeesDateTypes({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'type',
      type: 'select',
      label: `Date types ${labelPrefix}`,
      isSearch: false,
      tooltip: 'Select date types',
      placeholder: `Date types ${labelPrefix}`,
      excludeFromOtherAvailability: true,
      multiple: true,
      options: mockFilters.le_legal_entities.employees_number_date_types,
      validations: []
    }
  ]
}

function subFiltersEmployees({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'value',
      type: 'select',
      label: `Employees ${labelPrefix}`,
      isSearch: true,
      tooltip: 'Select employee count ranges',
      placeholder: `Employees ${labelPrefix}`,
      options: mockFilters.le_legal_entities.employees_number,
      excludeFromOtherAvailability: true,
      validations: []
    },
    ...advancedFields.currentAndHistorical,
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
    {
      id: 'dates',
      title: 'Dates',
      icon: '',
      tooltip: 'Filter by employee dates',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: [],
      children: [
        {
          id: 'dates',
          title: 'Dates',
          icon: '',
          tooltip: 'Employee dates',
          badge: {},
          access: {
            disabledForUserStatus: [],
            description: '',
            isShow: true
          },
          children: [
            {
              id: 'employees_number',
              title: 'Date #1',
              icon: '',
              tooltip: 'Employee date',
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
                  tooltip: 'Include specific dates',
                  subFilters: subFiltersEmployeesDates({ labelPrefix: 'to include' })
                },
                {
                  id: 'is_not_any_of',
                  type: 'availability',
                  label: 'Is not any of',
                  tooltip: 'Exclude specific dates',
                  subFilters: subFiltersEmployeesDates({ labelPrefix: 'to exclude' })
                },
                {
                  id: 'is_known',
                  type: 'availability',
                  label: 'Is known',
                  tooltip: 'Known dates',
                  subFilters: []
                },
                {
                  id: 'is_unknown',
                  type: 'availability',
                  label: 'Is unknown',
                  tooltip: 'Unknown dates',
                  subFilters: []
                }
              ]
            }
          ]
        },
        {
          id: 'employees_number_date_types',
          title: 'Types',
          icon: '',
          tooltip: 'Employee date types',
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
              tooltip: 'Include specific date types',
              subFilters: subFiltersEmployeesDateTypes({ labelPrefix: 'to include' })
            },
            {
              id: 'is_not_any_of',
              type: 'availability',
              label: 'Is not any of',
              tooltip: 'Exclude specific date types',
              subFilters: subFiltersEmployeesDateTypes({ labelPrefix: 'to exclude' })
            },
            {
              id: 'is_known',
              type: 'availability',
              label: 'Is known',
              tooltip: 'Known date types',
              subFilters: []
            },
            {
              id: 'is_unknown',
              type: 'availability',
              label: 'Is unknown',
              tooltip: 'Unknown date types',
              subFilters: []
            }
          ]
        }
      ]
    },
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

