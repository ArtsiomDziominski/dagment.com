import mockFilters from '~/helpers/data/mock/mock-filters'
import group_addresses from '~/config/filters/advanced/components/group/group_addresses'
import group_authorities from '~/config/filters/advanced/components/group/group_authorities'
import dates from '~/config/filters/advanced/components/dates'
import identifiers from '~/config/filters/advanced/components/identifiers'

function subFiltersIdentifierTypes({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'value',
      type: 'select',
      label: `Identifier types ${labelPrefix}`,
      isSearch: false,
      tooltip: '',
      placeholder: `Identifier types ${labelPrefix}`,
      multiple: true,
      options: mockFilters.le_legal_entities.identifier_types || [
        {
          id: 'transaction_id',
          name: 'Transaction ID'
        },
        {
          id: 'reference_number',
          name: 'Reference Number'
        },
        {
          id: 'contract_number',
          name: 'Contract Number'
        },
        {
          id: 'invoice_number',
          name: 'Invoice Number'
        }
      ],
      validations: []
    }
  ]
}

export default {
  id: 'identifiers',
  title: 'Identifiers',
  icon: '',
  tooltip: 'Filter transactions by identifiers',
  badge: {},
  access: {
    disabledForUserStatus: [],
    description: '',
    isShow: true
  },
  modifiers: [],
  children: [
    group_addresses({ id: 'identifier' }),
    group_authorities({ id: 'identifier' }),
    dates({ id: 'identifier' }),
    identifiers({ id: 'identifier' }),
    {
      id: 'identifier_types',
      title: 'Types',
      icon: '',
      tooltip: 'Filter by identifier types',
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
          subFilters: subFiltersIdentifierTypes({ labelPrefix: 'to include' })
        },
        {
          id: 'is_not_any_of',
          type: 'availability',
          label: 'Is not any of',
          tooltip: '',
          subFilters: subFiltersIdentifierTypes({ labelPrefix: 'to exclude' })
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

