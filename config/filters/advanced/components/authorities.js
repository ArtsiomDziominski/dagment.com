import mockFilters from '~/helpers/data/mock/mock-filters'

function subFiltersDocumentAuthorities({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'location',
      type: 'select',
      label: `Locations ${labelPrefix}`,
      isSearch: true,
      tooltip: '',
      placeholder: `Locations ${labelPrefix}`,
      multiple: false,
      options: mockFilters.le_legal_entities.document_authorities,
      validations: []
    },
    {
      id: 'value',
      type: 'select',
      label: `Authorities ${labelPrefix}`,
      isSearch: true,
      tooltip: '',
      placeholder: `Authorities ${labelPrefix}`,
      multiple: false,
      options: mockFilters.le_legal_entities.document_authorities,
      validations: []
    }
  ]
}

export default function authorities(params = { id: '' }) {
  const { id } = params
  const idAuthorities = id ? `${id}_` : ''

  return {
    id: `${idAuthorities}authorities`,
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
        subFilters: subFiltersDocumentAuthorities({ labelPrefix: 'to include' })
      },
      {
        id: 'is_not_any_of',
        type: 'availability',
        label: 'Is not any of',
        tooltip: '',
        subFilters: subFiltersDocumentAuthorities({ labelPrefix: 'to exclude' })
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
}
