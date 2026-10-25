import mockFilters from '~/helpers/data/mock/mock-filters'
import advancedFields from '~/config/filters/advanced/fields/advancedFields'

// Address Components
const subFiltersDocumentAddressComponent = [
  {
    id: 'type',
    type: 'select',
    label: 'Component types to include',
    isSearch: true,
    tooltip: '',
    placeholder: 'Component types to include',
    options: mockFilters.le_legal_entities.document_address_component_types,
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
  }
]

const subFiltersDocumentAddressComponentTypes = [
  {
    id: 'value',
    type: 'select',
    label: 'Component types to include',
    isSearch: true,
    tooltip: '',
    placeholder: 'Component types to include',
    multiple: true,
    options: mockFilters.le_legal_entities.document_address_component_types,
    validations: []
  }
]

// Address Locations
const subFiltersDocumentAddressLocations = [
  {
    id: 'type',
    type: 'select',
    label: 'Address types to include',
    isSearch: true,
    tooltip: '',
    placeholder: 'Address types to include',
    options: mockFilters.le_legal_entities.document_address_types,
    validations: []
  },
  ...advancedFields.currentAndHistorical,
  {
    id: 'value',
    type: 'select',
    label: 'Locations to include',
    isSearch: true,
    tooltip: '',
    placeholder: 'Locations to include',
    multiple: true,
    options: mockFilters.le_legal_entities.document_address_locations,
    validations: []
  }
]

const subFiltersDocumentAddressTypes = [
  {
    id: 'value',
    type: 'select',
    label: 'Address types to include',
    isSearch: false,
    tooltip: '',
    placeholder: 'Address types to include',
    options: mockFilters.le_legal_entities.document_address_types,
    validations: []
  }
]

// Authorities
const subFiltersDocumentAuthorities = [
  {
    id: 'location',
    type: 'select',
    label: 'Locations to include',
    isSearch: true,
    tooltip: '',
    placeholder: 'Locations to include',
    multiple: true,
    options: mockFilters.le_legal_entities.document_authorities,
    validations: []
  },
  {
    id: 'value',
    type: 'select',
    label: 'Authorities to include',
    isSearch: true,
    tooltip: '',
    placeholder: 'Authorities to include',
    multiple: true,
    options: mockFilters.le_legal_entities.document_authorities,
    validations: []
  }
]

const subFiltersDocumentAuthorityLocations = [
  {
    id: 'value',
    type: 'select',
    label: 'Authority locations to include',
    isSearch: false,
    tooltip: '',
    placeholder: 'Authority locations to include',
    multiple: true,
    options: mockFilters.le_legal_entities.document_authority_locations,
    validations: []
  }
]

// Data
const subFiltersDocumentData = [
  {
    id: 'type',
    type: 'select',
    label: 'Data types to include',
    isSearch: true,
    tooltip: '',
    placeholder: 'Data types to include',
    options: mockFilters.le_legal_entities.document_data_types,
    validations: []
  },
  ...advancedFields.startsWith,
  {
    id: 'value',
    type: 'input',
    label: 'Values to include',
    tooltip: '',
    placeholder: 'Values to include',
    validations: []
  }
]

const subFiltersDocumentDataTypes = [
  {
    id: 'value',
    type: 'select',
    label: 'Data types to include',
    isSearch: false,
    tooltip: '',
    placeholder: 'Data types to include',
    multiple: true,
    options: mockFilters.le_legal_entities.document_data_types,
    validations: []
  }
]

// Dates
const subFiltersDocumentDate1 = [
  {
    id: 'type',
    type: 'select',
    label: 'Date types to include',
    isSearch: true,
    tooltip: '',
    placeholder: 'Date types to include',
    options: mockFilters.le_legal_entities.document_date_types,
    validations: []
  },
  ...advancedFields.datepickerWithSelect
]

const subFiltersDocumentDateTypes = [
  {
    id: 'value',
    type: 'select',
    label: 'Date types to include',
    isSearch: false,
    tooltip: '',
    placeholder: 'Date types to include',
    multiple: true,
    options: mockFilters.le_legal_entities.document_date_types,
    validations: []
  }
]

// Identifiers
const subFiltersDocumentIdentifiers = [
  {
    id: 'type',
    type: 'select',
    label: 'Identifier types to include',
    isSearch: true,
    tooltip: '',
    placeholder: 'Identifier types to include',
    options: mockFilters.le_legal_entities.document_identifier_types,
    validations: []
  },
  ...advancedFields.startsWith,
  {
    id: 'value',
    type: 'input',
    label: 'Values to include',
    tooltip: '',
    placeholder: 'Values to include',
    validations: []
  }
]

const subFiltersDocumentIdentifierTypes = [
  {
    id: 'value',
    type: 'select',
    label: 'Identifier types to include',
    isSearch: false,
    tooltip: '',
    placeholder: 'Identifier types to include',
    multiple: true,
    options: mockFilters.le_legal_entities.document_identifier_types,
    validations: []
  }
]

// Types
const subFiltersDocumentTypes = [
  {
    id: 'value',
    type: 'select',
    label: 'Types',
    isSearch: false,
    tooltip: '',
    placeholder: 'Types',
    multiple: true,
    options: mockFilters.le_legal_entities.document_types,
    validations: []
  }
]

export default {
  id: 'documents',
  title: 'Documents',
  icon: '',
  tooltip: 'Filter transactions by documents',
  badge: {},
  access: {
    disabledForUserStatus: [],
    description: '',
    isShow: false
  },
  modifiers: [],
  children: [
    {
      id: 'addresses',
      title: 'Addresses',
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
              modifiers: [],
              children: [
                {
                  id: 'document_address_component_names',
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
                      subFilters: subFiltersDocumentAddressComponent
                    },
                    {
                      id: 'is_not_any_of',
                      type: 'availability',
                      label: 'Is not any of',
                      tooltip: '',
                      subFilters: subFiltersDocumentAddressComponent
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
              id: 'document_address_component_types',
              title: 'Types',
              icon: '',
              tooltip: '',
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
                  tooltip: '',
                  subFilters: subFiltersDocumentAddressComponentTypes
                },
                {
                  id: 'is_not_any_of',
                  type: 'availability',
                  label: 'Is not any of',
                  tooltip: '',
                  subFilters: subFiltersDocumentAddressComponentTypes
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
          id: 'document_address_locations',
          title: 'Locations',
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
              subFilters: subFiltersDocumentAddressLocations
            },
            {
              id: 'is_not_any_of',
              type: 'availability',
              label: 'Is not any of',
              tooltip: '',
              subFilters: subFiltersDocumentAddressLocations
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
        },
        {
          id: 'document_address_types',
          title: 'Types',
          icon: '',
          tooltip: '',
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
              tooltip: '',
              subFilters: subFiltersDocumentAddressTypes
            },
            {
              id: 'is_not_any_of',
              type: 'availability',
              label: 'Is not any of',
              tooltip: '',
              subFilters: subFiltersDocumentAddressTypes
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
      id: 'authorities',
      title: 'Authorities',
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
          id: 'document_authorities',
          title: 'Authorities',
          icon: '',
          tooltip: '',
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
              tooltip: '',
              subFilters: subFiltersDocumentAuthorities
            },
            {
              id: 'is_not_any_of',
              type: 'availability',
              label: 'Is not any of',
              tooltip: '',
              subFilters: subFiltersDocumentAuthorities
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
        },
        {
          id: 'document_authority_locations',
          title: 'Locations',
          icon: '',
          tooltip: '',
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
              tooltip: '',
              subFilters: subFiltersDocumentAuthorityLocations
            },
            {
              id: 'is_not_any_of',
              type: 'availability',
              label: 'Is not any of',
              tooltip: '',
              subFilters: subFiltersDocumentAuthorityLocations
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
      id: 'data',
      title: 'Data',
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
          id: 'document_data',
          title: 'Data',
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
              subFilters: subFiltersDocumentData
            },
            {
              id: 'is_not_any_of',
              type: 'availability',
              label: 'Is not any of',
              tooltip: '',
              subFilters: subFiltersDocumentData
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
        },
        {
          id: 'document_data_types',
          title: 'Types',
          icon: '',
          tooltip: '',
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
              tooltip: '',
              subFilters: subFiltersDocumentDataTypes
            },
            {
              id: 'is_not_any_of',
              type: 'availability',
              label: 'Is not any of',
              tooltip: '',
              subFilters: subFiltersDocumentDataTypes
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
              id: 'document',
              title: 'Date #1',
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
                  subFilters: subFiltersDocumentDate1
                },
                {
                  id: 'is_not_any_of',
                  type: 'availability',
                  label: 'Is not any of',
                  tooltip: '',
                  subFilters: subFiltersDocumentDate1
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
          id: 'document_date_types',
          title: 'Types',
          icon: '',
          tooltip: '',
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
              tooltip: '',
              subFilters: subFiltersDocumentDateTypes
            },
            {
              id: 'is_not_any_of',
              type: 'availability',
              label: 'Is not any of',
              tooltip: '',
              subFilters: subFiltersDocumentDateTypes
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
      id: 'identifiers',
      title: 'Identifiers',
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
          id: 'document_identifiers',
          title: 'Identifiers',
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
              subFilters: subFiltersDocumentIdentifiers
            },
            {
              id: 'is_not_any_of',
              type: 'availability',
              label: 'Is not any of',
              tooltip: '',
              subFilters: subFiltersDocumentIdentifiers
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
        },
        {
          id: 'document_identifier_types',
          title: 'Types',
          icon: '',
          tooltip: '',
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
              tooltip: '',
              subFilters: subFiltersDocumentIdentifierTypes
            },
            {
              id: 'is_not_any_of',
              type: 'availability',
              label: 'Is not any of',
              tooltip: '',
              subFilters: subFiltersDocumentIdentifierTypes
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
      id: 'document_types',
      title: 'Types',
      icon: '',
      tooltip: '',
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
          tooltip: '',
          subFilters: subFiltersDocumentTypes
        },
        {
          id: 'is_not_any_of',
          type: 'availability',
          label: 'Is not any of',
          tooltip: '',
          subFilters: subFiltersDocumentTypes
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

