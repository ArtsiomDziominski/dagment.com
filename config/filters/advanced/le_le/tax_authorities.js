import mockFilters from '~/helpers/data/mock/mock-filters'

export default {
  id: 'tax_authorities',
  title: 'Tax authorities',
  icon: '',
  tooltip: '',
  badge: {},
  access: {
    disabledForUserStatus: [],
    description: '',
    isShow: true
  },
  modifiers: [],
  children: [
    {
      id: 'components',
      title: 'Components',
      icon: '',
      tooltip: '',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: [],
      children: [
        {
          id: 'components',
          title: 'Components',
          icon: '',
          tooltip: '',
          badge: {},
          access: {
            disabledForUserStatus: [],
            description: '',
            isShow: true
          },
          children: [
            {
              id: 'tax_authority_component_names',
              title: 'Component #1',
              icon: '',
              tooltip: '',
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
                  tooltip: '',
                  subFilters: [
                    {
                      id: 'type',
                      type: 'select',
                      label: 'Authority types to include',
                      isSearch: true,
                      tooltip: '',
                      placeholder: 'Authority types to include',
                      options: mockFilters.le_legal_entities.tax_authority_types || [],
                      validations: []
                    },
                    {
                      id: 'accuracy',
                      type: 'select',
                      label: 'Starts with',
                      tooltip: '',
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
                      tooltip: '',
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
                },
                {
                  id: 'is_not_any_of',
                  type: 'availability',
                  label: 'Is not any of',
                  tooltip: '',
                  subFilters: [
                    {
                      id: 'type',
                      type: 'select',
                      label: 'Authority types to include',
                      isSearch: true,
                      tooltip: '',
                      placeholder: 'Authority types to include',
                      options: mockFilters.le_legal_entities.tax_authority_types || [],
                      validations: []
                    },
                    {
                      id: 'accuracy',
                      type: 'select',
                      label: 'Starts with',
                      tooltip: '',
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
                      tooltip: '',
                      placeholder: 'Values to include',
                      validations: []
                    },
                    {
                      id: 'value',
                      type: 'field-checkbox-picker',
                      label: 'Select values',
                      tooltip: 'Choose specific values to exclude',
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
        },
        {
          id: 'tax_authority_component_types',
          title: 'Types',
          icon: '',
          tooltip: '',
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
              tooltip: '',
              subFilters: [
                {
                  id: 'type',
                  type: 'select',
                  label: 'Authority types to include',
                  isSearch: true,
                  tooltip: '',
                  placeholder: 'Authority types to include',
                  options: mockFilters.le_legal_entities.tax_authority_types || [],
                  validations: []
                }
              ]
            },
            {
              id: 'is_not_any_of',
              type: 'availability',
              label: 'Is not any of',
              tooltip: '',
              subFilters: [
                {
                  id: 'type',
                  type: 'select',
                  label: 'Authority types to include',
                  isSearch: true,
                  tooltip: '',
                  placeholder: 'Authority types to include',
                  options: mockFilters.le_legal_entities.tax_authority_types || [],
                  validations: []
                }
              ]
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
    },
    {
      id: 'dates',
      title: 'Dates',
      icon: '',
      tooltip: '',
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
          tooltip: '',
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
              tooltip: '',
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
                  tooltip: '',
                  subFilters: [
                    {
                      id: 'type',
                      type: 'select',
                      label: 'Date types to include',
                      isSearch: true,
                      tooltip: '',
                      placeholder: 'Date types to include',
                      options: mockFilters.le_legal_entities.tax_authority_date_types || [],
                      validations: []
                    },
                    {
                      id: '_dates',
                      type: 'select',
                      label: 'Select date format',
                      tooltip: '',
                      placeholder: 'Select date format',
                      preSelection: 0,
                      options: [
                        {
                          id: 'exact',
                          name: 'Exact date'
                        },
                        {
                          id: 'range',
                          name: 'Date range'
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
                },
                {
                  id: 'is_not_any_of',
                  type: 'availability',
                  label: 'Is not any of',
                  tooltip: '',
                  subFilters: [
                    {
                      id: 'type',
                      type: 'select',
                      label: 'Date types to include',
                      isSearch: true,
                      tooltip: '',
                      placeholder: 'Date types to include',
                      options: mockFilters.le_legal_entities.tax_authority_date_types || [],
                      validations: []
                    },
                    {
                      id: '_dates',
                      type: 'select',
                      label: 'Select date format',
                      tooltip: '',
                      placeholder: 'Select date format',
                      preSelection: 0,
                      options: [
                        {
                          id: 'exact',
                          name: 'Exact date'
                        },
                        {
                          id: 'range',
                          name: 'Date range'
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
        },
        {
          id: 'tax_authority_date_types',
          title: 'Types',
          icon: '',
          tooltip: '',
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
              tooltip: '',
              subFilters: [
                {
                  id: 'type',
                  type: 'select',
                  label: 'Date types to include',
                  isSearch: true,
                  tooltip: '',
                  placeholder: 'Date types to include',
                  options: mockFilters.le_legal_entities.tax_authority_date_types || [],
                  validations: []
                }
              ]
            },
            {
              id: 'is_not_any_of',
              type: 'availability',
              label: 'Is not any of',
              tooltip: '',
              subFilters: [
                {
                  id: 'type',
                  type: 'select',
                  label: 'Date types to include',
                  isSearch: true,
                  tooltip: '',
                  placeholder: 'Date types to include',
                  options: mockFilters.le_legal_entities.tax_authority_date_types || [],
                  validations: []
                }
              ]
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
    },
    {
      id: 'tax_authority_locations',
      title: 'Locations',
      icon: '',
      tooltip: '',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: [],
      filters: [
        {
          id: 'is_any_of',
          type: 'availability',
          label: 'Is any of',
          tooltip: '',
          subFilters: [
            {
              id: 'type',
              type: 'select',
              label: 'Authority types to include',
              isSearch: true,
              tooltip: '',
              placeholder: 'Authority types to include',
              options: mockFilters.le_legal_entities.tax_authority_types || [],
              validations: []
            },
            {
              id: 'type',
              type: 'select',
              label: 'Current and historical',
              isSearch: true,
              tooltip: '',
              placeholder: 'Current and historical',
              options: [
                {
                  id: 'currentAndHistorical',
                  name: 'Current and historical'
                },
                {
                  id: '1',
                  name: 'Current'
                },
                {
                  id: '0',
                  name: 'Historical'
                }
              ],
              validations: []
            },
            {
              id: 'type',
              type: 'select',
              label: 'Locations to include',
              isSearch: true,
              tooltip: '',
              placeholder: 'Locations to include',
              options: mockFilters.le_legal_entities.tax_authority_locations || [],
              validations: []
            }
          ]
        },
        {
          id: 'is_not_any_of',
          type: 'availability',
          label: 'Is not any of',
          tooltip: '',
          subFilters: [
            {
              id: 'type',
              type: 'select',
              label: 'Authority types to include',
              isSearch: true,
              tooltip: '',
              placeholder: 'Authority types to include',
              options: mockFilters.le_legal_entities.tax_authority_types || [],
              validations: []
            },
            {
              id: 'type',
              type: 'select',
              label: 'Current and historical',
              isSearch: true,
              tooltip: '',
              placeholder: 'Current and historical',
              options: [
                {
                  id: 'currentAndHistorical',
                  name: 'Current and historical'
                },
                {
                  id: '1',
                  name: 'Current'
                },
                {
                  id: '0',
                  name: 'Historical'
                }
              ],
              validations: []
            },
            {
              id: 'type',
              type: 'select',
              label: 'Locations to include',
              isSearch: true,
              tooltip: '',
              placeholder: 'Locations to include',
              options: mockFilters.le_legal_entities.tax_authority_locations || [],
              validations: []
            }
          ]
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
