import mockFilters from '~/helpers/data/mock/mock-filters'

const subFiltersRegistrationAuthorities = [
  {
    id: 'location',
    type: 'select',
    label: 'Locations to include',
    isSearch: true,
    tooltip: 'Select authority locations',
    placeholder: 'Locations to include',
    options: [],
    validations: []
  },
  {
    id: 'location',
    type: 'select',
    label: 'Authorities to include',
    isSearch: true,
    tooltip: 'Select authority locations',
    placeholder: 'Authorities to include',
    options: [],
    validations: []
  }
]

const subFiltersRegistrationAuthoritiesLocations = [
  {
    id: 'value',
    type: 'select',
    label: 'Authority locations to include',
    isSearch: true,
    tooltip: 'Select authority locations',
    placeholder: 'Authority locations to include',
    options: [],
    validations: []
  }
]

const subFiltersRegistrationAuthoritiesDates = [
  {
    id: 'type',
    type: 'select',
    label: 'Date types to include',
    isSearch: true,
    tooltip: 'Select date types',
    placeholder: 'Date types to include',
    options: [],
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

const subFiltersRegistrationAuthoritiesDateTypes = [
  {
    id: 'type',
    type: 'select',
    label: 'Date types to include',
    isSearch: true,
    tooltip: 'Select date types',
    placeholder: 'Date types to include',
    options: [],
    validations: []
  }
]

export default {
  id: 'authorities',
  title: 'Authorities',
  icon: '',
  tooltip: 'Filter companies by registration and tax authorities',
  badge: {},
  access: {
    disabledForUserStatus: [
      'notReg',
      'registration',
      'subscription:free',
      'subscription:basic'
    ],
    description: 'Available only for users with PRO subscription',
    isShow: false // If you change it to true, you need to check the ID and fields in the documentation https://kb.unum.by/dagment.ai/knowledges/category/view/23319
  },
  modifiers: [],
  children: [
    {
      id: 'registration_authorities',
      title: 'Registration authorities',
      icon: '',
      tooltip: 'Filter by registration authorities',
      badge: { },
      access: {
        disabledForUserStatus: [
          'notReg',
          'registration',
          'subscription:free',
          'subscription:basic'
        ],
        description: 'Available only for users with PRO subscription',
        isShow: true
      },
      modifiers: ['availability', 'location'],
      children: [
        {
          id: 'registration_authorities',
          title: 'Registration authorities',
          icon: '',
          tooltip: 'Select registration authorities',
          badge: {},
          access: {
            disabledForUserStatus: [],
            description: '',
            isShow: true
          },
          modifiers: ['availability', 'location'],
          filters: [
            {
              id: 'is_any_of',
              type: 'availability',
              label: 'Is any of',
              tooltip: 'Include specific registration authorities',
              subFilters: subFiltersRegistrationAuthorities
            },
            {
              id: 'is_not_any_of',
              type: 'availability',
              label: 'Is not any of',
              tooltip: 'Exclude specific registration authorities',
              subFilters: subFiltersRegistrationAuthorities
            },
            {
              id: 'is_known',
              type: 'availability',
              label: 'Is known',
              tooltip: 'Known registration authorities',
              subFilters: []
            },
            {
              id: 'is_unknown',
              type: 'availability',
              label: 'Is unknown',
              tooltip: 'Unknown registration authorities',
              subFilters: []
            }
          ]
        },
        {
          id: 'registration_authority_locations',
          title: 'Locations',
          icon: '',
          tooltip: 'Filter by authority locations',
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
              tooltip: 'Include specific locations',
              subFilters: subFiltersRegistrationAuthoritiesLocations
            },
            {
              id: 'is_not_any_of',
              type: 'availability',
              label: 'Is not any of',
              tooltip: 'Exclude specific locations',
              subFilters: subFiltersRegistrationAuthoritiesLocations
            },
            {
              id: 'is_known',
              type: 'availability',
              label: 'Is known',
              tooltip: 'Known locations',
              subFilters: []
            },
            {
              id: 'is_unknown',
              type: 'availability',
              label: 'Is unknown',
              tooltip: 'Unknown locations',
              subFilters: []
            }
          ]
        },
        {
          id: 'registration_authority',
          title: 'Dates',
          icon: '',
          tooltip: 'Filter by registration authority dates',
          badge: {},
          access: {
            disabledForUserStatus: [
              'notReg',
              'registration',
              'subscription:free',
              'subscription:basic'
            ],
            description: 'Available only for users with PRO subscription',
            isShow: true
          },
          modifiers: [],
          children: [
            {
              id: 'registration_authority',
              title: 'Dates',
              icon: '',
              tooltip: 'Registration authority dates',
              badge: {},
              access: {
                disabledForUserStatus: [
                  'notReg',
                  'registration',
                  'subscription:free',
                  'subscription:basic'
                ],
                description: 'Available only for users with PRO subscription',
                isShow: true
              },
              children: [
                {
                  id: 'registration_authority',
                  title: 'Date #1',
                  icon: '',
                  tooltip: 'Registration authority date',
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
                      subFilters: subFiltersRegistrationAuthoritiesDates
                    },
                    {
                      id: 'is_not_any_of',
                      type: 'availability',
                      label: 'Is not any of',
                      tooltip: 'Exclude specific dates',
                      subFilters: subFiltersRegistrationAuthoritiesDates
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
              id: 'registration_authority_date_types',
              title: 'Types',
              icon: '',
              tooltip: 'Registration authority date types',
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
                  subFilters: subFiltersRegistrationAuthoritiesDateTypes
                },
                {
                  id: 'is_not_any_of',
                  type: 'availability',
                  label: 'Is not any of',
                  tooltip: 'Exclude specific date types',
                  subFilters: subFiltersRegistrationAuthoritiesDateTypes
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
        }
      ]
    },
    {
      id: 'tax_authorities',
      title: 'Tax authorities',
      icon: '',
      tooltip: 'Filter by tax authorities',
      badge: {},
      access: {
        disabledForUserStatus: [
          'notReg',
          'registration',
          'subscription:free',
          'subscription:basic'
        ],
        description: 'Available only for users with PRO subscription',
        isShow: true
      },
      modifiers: ['availability', 'location'],
      children: [
        {
          id: 'tax_authorities',
          title: 'Tax authorities',
          icon: '',
          tooltip: 'Select tax authorities',
          badge: {},
          access: {
            disabledForUserStatus: [],
            description: '',
            isShow: true
          },
          modifiers: ['availability', 'location'],
          filters: [
            {
              id: 'is_any_of',
              type: 'availability',
              label: 'Is any of',
              tooltip: 'Include specific tax authorities',
              subFilters: subFiltersRegistrationAuthorities
            },
            {
              id: 'is_not_any_of',
              type: 'availability',
              label: 'Is not any of',
              tooltip: 'Exclude specific tax authorities',
              subFilters: subFiltersRegistrationAuthorities
            },
            {
              id: 'is_known',
              type: 'availability',
              label: 'Is known',
              tooltip: 'Known tax authorities',
              subFilters: []
            },
            {
              id: 'is_unknown',
              type: 'availability',
              label: 'Is unknown',
              tooltip: 'Unknown tax authorities',
              subFilters: []
            }
          ]
        },
        {
          id: 'tax_authority_locations',
          title: 'Locations',
          icon: '',
          tooltip: 'Filter by authority locations',
          badge: {},
          access: {
            disabledForUserStatus: [ ],
            description: '',
            isShow: true
          },
          modifiers: ['availability'],
          filters: [
            {
              id: 'is_any_of',
              type: 'availability',
              label: 'Is any of',
              tooltip: 'Include specific locations',
              subFilters: subFiltersRegistrationAuthoritiesLocations
            },
            {
              id: 'is_not_any_of',
              type: 'availability',
              label: 'Is not any of',
              tooltip: 'Exclude specific locations',
              subFilters: subFiltersRegistrationAuthoritiesLocations
            },
            {
              id: 'is_known',
              type: 'availability',
              label: 'Is known',
              tooltip: 'Known locations',
              subFilters: []
            },
            {
              id: 'is_unknown',
              type: 'availability',
              label: 'Is unknown',
              tooltip: 'Unknown locations',
              subFilters: []
            }
          ]
        },
        {
          id: 'tax_authority',
          title: 'Dates',
          icon: '',
          tooltip: 'Filter by tax authority dates',
          badge: {},
          access: {
            disabledForUserStatus: [],
            description: '',
            isShow: true
          },
          modifiers: [],
          children: [
            {
              id: 'tax_authority',
              title: 'Dates',
              icon: '',
              tooltip: 'Tax authority dates',
              badge: {},
              access: {
                disabledForUserStatus: [],
                description: '',
                isShow: true
              },
              children: [
                {
                  id: 'tax_authority',
                  title: 'Date #1',
                  icon: '',
                  tooltip: 'Tax authority date',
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
                      subFilters: subFiltersRegistrationAuthoritiesDates
                    },
                    {
                      id: 'is_not_any_of',
                      type: 'availability',
                      label: 'Is not any of',
                      tooltip: 'Exclude specific dates',
                      subFilters: subFiltersRegistrationAuthoritiesDates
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
              id: 'tax_authority_date_types',
              title: 'Types',
              icon: '',
              tooltip: 'Tax authority date types',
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
                  subFilters: subFiltersRegistrationAuthoritiesDateTypes
                },
                {
                  id: 'is_not_any_of',
                  type: 'availability',
                  label: 'Is not any of',
                  tooltip: 'Exclude specific date types',
                  subFilters: subFiltersRegistrationAuthoritiesDateTypes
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
        }
      ]
    }
  ]
}

