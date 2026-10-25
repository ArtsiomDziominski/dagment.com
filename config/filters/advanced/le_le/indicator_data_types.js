import mockFilters from '~/helpers/data/mock/mock-filters'
import advancedFields from '~/config/filters/advanced/fields/advancedFields'

const subFiltersFeaturesData = [
  {
    id: 'type',
    type: 'select',
    label: 'Data types to include',
    isSearch: true,
    tooltip: 'Select data types',
    placeholder: 'Data types to include',
    options: mockFilters.le_legal_entities.indicator_data_types,
    validations: []
  },
  {
    id: 'accuracy',
    type: 'select',
    label: 'Starts with',
    tooltip: 'Search accuracy',
    placeholder: 'Starts with',
    options: [
      {
        id: 'exact',
        name: 'Exact'
      },
      {
        id: 'start_with',
        name: 'Starts with'
      },
      {
        id: 'includes',
        name: 'Includes'
      }
    ],
    validations: []
  },
  {
    id: 'value',
    type: 'input',
    label: 'Values to include',
    tooltip: 'Enter values to search for',
    placeholder: 'Values to include',
    validations: []
  },
  {
    id: 'value',
    type: 'field-checkbox-picker',
    label: 'Select values',
    tooltip: 'Choose specific values',
    tableColumns: [
      {
        id: 'name'
      }
    ],
    options: [],
    optionsSource: {
      url: null,
      params: {},
      data: {
        params: {
          count: 1000
        }
      }
    }
  }
]

const subFiltersFeaturesDataTypes = [
  {
    id: 'type',
    type: 'select',
    label: 'Data types to include',
    isSearch: true,
    tooltip: 'Select data types',
    placeholder: 'Data types to include',
    options: mockFilters.le_legal_entities.indicator_data_types,
    validations: []
  }
]

const subFiltersFeaturesDates = [
  {
    id: 'type',
    type: 'select',
    label: 'Date types to include',
    isSearch: true,
    tooltip: 'Select date types',
    placeholder: 'Date types to include',
    options: mockFilters.le_legal_entities.indicator_date_types,
    validations: []
  },
  {
    id: '_dates',
    type: 'select',
    label: 'Select date format',
    tooltip: 'Date format',
    placeholder: 'Select date format',
    preSelection: 0,
    options: [
      {
        id: 'dates_full',
        name: 'Exact date'
      },
      {
        id: 'dates_years',
        name: 'Year'
      }
    ],
    validations: []
  },
  [
    {
      id: ':from',
      type: 'datepicker',
      label: 'From',
      placeholder: 'From'
    },
    {
      id: ':to',
      type: 'datepicker',
      label: 'To',
      placeholder: 'To'
    }
  ]
]

const subFiltersFeaturesDateTypes = [
  {
    id: 'type',
    type: 'select',
    label: 'Date types to include',
    isSearch: true,
    tooltip: 'Select date types',
    placeholder: 'Date types to include',
    options: mockFilters.le_legal_entities.indicator_date_types,
    validations: []
  }
]

const subFiltersFeatures = [
  {
    id: 'type',
    type: 'select',
    label: 'Features to include',
    isSearch: true,
    tooltip: 'Select features',
    placeholder: 'Features to include',
    options: mockFilters.le_legal_entities.indicator_types,
    validations: []
  },
  ...advancedFields.currentAndHistorical,
  ...advancedFields.fieldYesNo
]

const subFiltersFeaturesTypes = [
  {
    id: 'type',
    type: 'select',
    label: 'Feature types to include',
    isSearch: true,
    tooltip: 'Select feature types',
    placeholder: 'Feature types to include',
    options: mockFilters.le_legal_entities.indicator_types,
    validations: []
  }
]

export default {
  id: 'indicator_data_types',
  title: 'Features',
  icon: '',
  tooltip: 'Filter companies by features and indicators',
  badge: {},
  access: {
    disabledForUserStatus: [],
    description: '',
    isShow: true
  },
  modifiers: [],
  children: [
    {
      id: 'data',
      title: 'Data',
      icon: '',
      tooltip: 'Feature data',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: ['availability', 'accuracy', 'type'],
      children: [
        {
          id: 'data',
          title: 'Data',
          icon: '',
          tooltip: 'Feature data',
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
              tooltip: 'Include specific data',
              subFilters: subFiltersFeaturesData
            },
            {
              id: 'is_not_any_of',
              type: 'availability',
              label: 'Is not any of',
              tooltip: 'Exclude specific data',
              subFilters: subFiltersFeaturesData
            },
            {
              id: 'is_known',
              type: 'availability',
              label: 'Is known',
              tooltip: 'Known data',
              subFilters: []
            },
            {
              id: 'is_unknown',
              type: 'availability',
              label: 'Is unknown',
              tooltip: 'Unknown data',
              subFilters: []
            }
          ]
        },
        {
          id: 'indicator_data_types',
          title: 'Types',
          icon: '',
          tooltip: 'Feature data types',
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
              tooltip: 'Include specific data types',
              subFilters: subFiltersFeaturesDataTypes
            },
            {
              id: 'is_not_any_of',
              type: 'availability',
              label: 'Is not any of',
              tooltip: 'Exclude specific data types',
              subFilters: subFiltersFeaturesDataTypes
            },
            {
              id: 'is_known',
              type: 'availability',
              label: 'Is known',
              tooltip: 'Known data types',
              subFilters: []
            },
            {
              id: 'is_unknown',
              type: 'availability',
              label: 'Is unknown',
              tooltip: 'Unknown data types',
              subFilters: []
            }
          ]
        }
      ]
    },
    {
      id: 'dates',
      title: 'Dates',
      icon: '',
      tooltip: 'Feature dates',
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
          tooltip: 'Feature dates',
          badge: {},
          access: {
            disabledForUserStatus: [],
            description: '',
            isShow: true
          },
          children: [
            {
              id: 'indicator',
              title: 'Date #1',
              icon: '',
              tooltip: 'Feature date',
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
                  tooltip: 'Include specific dates',
                  subFilters: subFiltersFeaturesDates
                },
                {
                  id: 'is_not_any_of',
                  type: 'availability',
                  label: 'Is not any of',
                  tooltip: 'Exclude specific dates',
                  subFilters: subFiltersFeaturesDates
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
          id: 'indicator_date_types',
          title: 'Types',
          icon: '',
          tooltip: 'Feature date types',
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
              subFilters: subFiltersFeaturesDateTypes
            },
            {
              id: 'is_not_any_of',
              type: 'availability',
              label: 'Is not any of',
              tooltip: 'Exclude specific date types',
              subFilters: subFiltersFeaturesDateTypes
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
      id: 'features',
      title: 'Features',
      icon: '',
      tooltip: 'Feature indicators',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: [],
      children: [
        {
          id: 'features',
          title: 'Feature #1',
          icon: '',
          tooltip: 'Feature indicator',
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
              tooltip: 'Include specific features',
              subFilters: subFiltersFeatures
            },
            {
              id: 'is_not_any_of',
              type: 'availability',
              label: 'Is not any of',
              tooltip: 'Exclude specific features',
              subFilters: subFiltersFeatures
            },
            {
              id: 'is_known',
              type: 'availability',
              label: 'Is known',
              tooltip: 'Known features',
              subFilters: []
            },
            {
              id: 'is_unknown',
              type: 'availability',
              label: 'Is unknown',
              tooltip: 'Unknown features',
              subFilters: []
            }
          ]
        }
      ]
    },
    {
      id: 'indicator_types',
      title: 'Types',
      icon: '',
      tooltip: 'Feature types',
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
          tooltip: 'Include specific feature types',
          subFilters: subFiltersFeaturesTypes
        },
        {
          id: 'is_not_any_of',
          type: 'availability',
          label: 'Is not any of',
          tooltip: 'Exclude specific feature types',
          subFilters: subFiltersFeaturesTypes
        },
        {
          id: 'is_known',
          type: 'availability',
          label: 'Is known',
          tooltip: 'Known feature types',
          subFilters: []
        },
        {
          id: 'is_unknown',
          type: 'availability',
          label: 'Is unknown',
          tooltip: 'Unknown feature types',
          subFilters: []
        }
      ]
    }
  ]
}
