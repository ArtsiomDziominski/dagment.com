import mockFilters from '~/helpers/data/mock/mock-filters'

const subFilters = [
  {
    id: 'type',
    type: 'select',
    label: 'Data types to include',
    isSearch: true,
    tooltip: 'Select data types',
    placeholder: 'Data types to include',
    options: mockFilters.le_legal_entities.legal_entity_data_types,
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
    optionsSource: null
  }
]

export default {
  id: 'data_types',
  title: 'Data',
  icon: '',
  tooltip: 'Data filters',
  badge: {},
  access: {
    disabledForUserStatus: [],
    description: '',
    isShow: false  // If you change it to true, you need to check the ID and fields in the documentation https://kb.unum.by/dagment.ai/knowledges/category/view/23289
  },
  modifiers: [],
  children: [
    {
      id: 'legal_entity_data',
      title: 'Data',
      icon: '',
      tooltip: 'Legal entity data',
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
          subFilters
        },
        {
          id: 'is_not_any_of',
          type: 'availability',
          label: 'Is not any of',
          tooltip: 'Exclude specific data',
          subFilters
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
      id: 'legal_entity_data_types',
      title: 'Types',
      icon: '',
      tooltip: 'Legal entity data types',
      badge: {},
      access: {
        disabledForUserStatus: [
          'registration'
        ],
        description: 'Available only for registered users',
        isShow: true
      },
      modifiers: ['availability', 'accuracy', 'type'],
      filters: [
        {
          id: 'is_any_of',
          type: 'availability',
          label: 'Is any of',
          tooltip: 'Include specific data types',
          subFilters: [
            {
              id: 'type',
              type: 'select',
              label: 'Data types to include',
              isSearch: true,
              tooltip: 'Select data types',
              placeholder: 'Data types to include',
              options: mockFilters.le_legal_entities.legal_entity_data_types,
              validations: []
            }
          ]
        },
        {
          id: 'is_not_any_of',
          type: 'availability',
          label: 'Is not any of',
          tooltip: 'Exclude specific data types',
          subFilters: [
            {
              id: 'type',
              type: 'select',
              label: 'Data types to exclude',
              isSearch: true,
              tooltip: 'Select data types',
              placeholder: 'Data types to exclude',
              options: mockFilters.le_legal_entities.legal_entity_data_types,
              validations: []
            }
          ]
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
}
