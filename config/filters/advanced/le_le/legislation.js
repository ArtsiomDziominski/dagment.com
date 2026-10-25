import mockFilters from '~/helpers/data/mock/mock-filters'

const subFiltersLegislationDates = [
  {
    id: 'type',
    type: 'select',
    label: 'Date types to include',
    isSearch: true,
    tooltip: 'Select date types',
    placeholder: 'Date types to include',
    options: mockFilters.le_legal_entities.legislation_date_types,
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

const subFiltersLegislationDateTypes = [
  {
    id: 'type',
    type: 'select',
    label: 'Date types to include',
    isSearch: true,
    tooltip: 'Select date types',
    placeholder: 'Date types to include',
    options: mockFilters.le_legal_entities.legislation_date_types,
    validations: []
  }
]

const subFiltersLegislation = [
  {
    id: 'value',
    type: 'select',
    label: 'Legislation to include',
    isSearch: true,
    tooltip: 'Select legislation',
    placeholder: 'Legislation to include',
    options: mockFilters.le_legal_entities.legislation,
    validations: []
  }
]

export default {
  id: 'legislation',
  title: 'Legislation',
  icon: '',
  tooltip: 'Filter companies by legislation',
  badge: {},
  access: {
    disabledForUserStatus: [],
    description: '',
    isShow: false  // If you change it to true, you need to check the ID and fields in the documentation https://kb.unum.by/dagment.ai/knowledges/category/view/23294
  },
  modifiers: [],
  children: [
    {
      id: 'dates',
      title: 'Dates',
      icon: '',
      tooltip: 'Legislation dates',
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
          tooltip: 'Legislation dates',
          badge: {},
          access: {
            disabledForUserStatus: [],
            description: '',
            isShow: true
          },
          children: [
            {
              id: 'legislation',
              title: 'Date #1',
              icon: '',
              tooltip: 'Legislation date',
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
                  subFilters: subFiltersLegislationDates
                },
                {
                  id: 'is_not_any_of',
                  type: 'availability',
                  label: 'Is not any of',
                  tooltip: 'Exclude specific dates',
                  subFilters: subFiltersLegislationDates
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
          id: 'legislation_date_types',
          title: 'Types',
          icon: '',
          tooltip: 'Legislation date types',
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
              subFilters: subFiltersLegislationDateTypes
            },
            {
              id: 'is_not_any_of',
              type: 'availability',
              label: 'Is not any of',
              tooltip: 'Exclude specific date types',
              subFilters: subFiltersLegislationDateTypes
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
      id: 'legislation',
      title: 'Legislation',
      icon: '',
      tooltip: 'Legislation selection',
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
          tooltip: 'Include specific legislation',
          subFilters: subFiltersLegislation
        },
        {
          id: 'is_not_any_of',
          type: 'availability',
          label: 'Is not any of',
          tooltip: 'Exclude specific legislation',
          subFilters: subFiltersLegislation
        },
        {
          id: 'is_known',
          type: 'availability',
          label: 'Is known',
          tooltip: 'Known legislation',
          subFilters: []
        },
        {
          id: 'is_unknown',
          type: 'availability',
          label: 'Is unknown',
          tooltip: 'Unknown legislation',
          subFilters: []
        }
      ]
    }
  ]
}
