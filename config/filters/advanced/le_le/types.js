import mockFilters from '~/helpers/data/mock/mock-filters'
import types from '~/config/filters/advanced/components/types'

function subFiltersTypesDurations({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'value',
      type: 'select',
      label: `Durations ${labelPrefix}`,
      isSearch: true,
      tooltip: 'Select durations',
      placeholder: `Durations ${labelPrefix}`,
      multiple: true,
      excludeFromOtherAvailability: true,
      options: mockFilters.le_legal_entities.duration_types,
      validations: []
    }
  ]
}

function subFiltersTypesKinds({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'value',
      type: 'select',
      label: `Kinds ${labelPrefix}`,
      isSearch: false,
      tooltip: 'Select kinds',
      placeholder: `Kinds ${labelPrefix}`,
      multiple: true,
      excludeFromOtherAvailability: true,
      options: mockFilters.le_legal_entities.kinds,
      validations: []
    }
  ]
}

function subFiltersTypesLimitedUnlimited({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'value',
      type: 'select',
      label: `Values ${labelPrefix}`,
      isSearch: false,
      tooltip: 'Select values',
      placeholder: `Values ${labelPrefix}`,
      multiple: true,
      excludeFromOtherAvailability: true,
      options: mockFilters.le_legal_entities.private_company_types,
      validations: []
    }
  ]
}

function subFiltersTypesNonProfits({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'value',
      type: 'select',
      label: `Non-profits ${labelPrefix}`,
      isSearch: false,
      tooltip: 'Select non-profits',
      placeholder: `Non-profits ${labelPrefix}`,
      multiple: true,
      excludeFromOtherAvailability: true,
      options: mockFilters.le_legal_entities.nonprofit_types,
      validations: []
    }
  ]
}

function subFiltersTypesPublicPrivate({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'value',
      type: 'select',
      label: `Values ${labelPrefix}`,
      isSearch: false,
      tooltip: 'Select values',
      placeholder: `Values ${labelPrefix}`,
      multiple: true,
      excludeFromOtherAvailability: true,
      options: mockFilters.le_legal_entities.public_types,
      validations: []
    }
  ]
}

function subFiltersTypesSubtypes({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'value',
      type: 'select',
      label: `Subtypes ${labelPrefix}`,
      isSearch: false,
      tooltip: 'Select subtypes',
      placeholder: `Subtypes ${labelPrefix}`,
      multiple: true,
      excludeFromOtherAvailability: true,
      options: mockFilters.le_legal_entities.subtypes,
      validations: []
    }
  ]
}

export default {
  id: 'types',
  title: 'Types',
  icon: '',
  tooltip: 'Filter companies by types',
  badge: {},
  access: {
    disabledForUserStatus: [],
    description: '',
    isShow: true
  },
  modifiers: [],
  children: [
    {
      id: 'duration_types',
      title: 'Durations',
      icon: '',
      tooltip: 'Duration types',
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
          tooltip: 'Include specific durations',
          subFilters: subFiltersTypesDurations({ labelPrefix: 'to include' })
        },
        {
          id: 'is_not_any_of',
          type: 'availability',
          label: 'Is not any of',
          tooltip: 'Exclude specific durations',
          subFilters: subFiltersTypesDurations({ labelPrefix: 'to exclude' })
        },
        {
          id: 'is_known',
          type: 'availability',
          label: 'Is known',
          tooltip: 'Known durations',
          subFilters: []
        },
        {
          id: 'is_unknown',
          type: 'availability',
          label: 'Is unknown',
          tooltip: 'Unknown durations',
          subFilters: []
        }
      ]
    },
    {
      id: 'kinds',
      title: 'Kinds',
      icon: '',
      tooltip: 'Company kinds',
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
          tooltip: 'Include specific kinds',
          subFilters: subFiltersTypesKinds({ labelPrefix: 'to include' })
        },
        {
          id: 'is_not_any_of',
          type: 'availability',
          label: 'Is not any of',
          tooltip: 'Exclude specific kinds',
          subFilters: subFiltersTypesKinds({ labelPrefix: 'to exclude' })
        },
        {
          id: 'is_known',
          type: 'availability',
          label: 'Is known',
          tooltip: 'Known kinds',
          subFilters: []
        },
        {
          id: 'is_unknown',
          type: 'availability',
          label: 'Is unknown',
          tooltip: 'Unknown kinds',
          subFilters: []
        }
      ]
    },
    {
      id: 'private_company_types',
      title: 'Limited / Unlimited',
      icon: '',
      tooltip: 'Limited / Unlimited values',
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
          tooltip: 'Include specific values',
          subFilters: subFiltersTypesLimitedUnlimited({ labelPrefix: 'to include' })
        },
        {
          id: 'is_not_any_of',
          type: 'availability',
          label: 'Is not any of',
          tooltip: 'Exclude specific values',
          subFilters: subFiltersTypesLimitedUnlimited({ labelPrefix: 'to exclude' })
        },
        {
          id: 'is_known',
          type: 'availability',
          label: 'Is known',
          tooltip: 'Known values',
          subFilters: []
        },
        {
          id: 'is_unknown',
          type: 'availability',
          label: 'Is unknown',
          tooltip: 'Unknown values',
          subFilters: []
        }
      ]
    },
    {
      id: 'nonprofit_types',
      title: 'Non-profits',
      icon: '',
      tooltip: 'Non-profit types',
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
          tooltip: 'Include specific non-profits',
          subFilters: subFiltersTypesNonProfits({ labelPrefix: 'to include' })
        },
        {
          id: 'is_not_any_of',
          type: 'availability',
          label: 'Is not any of',
          tooltip: 'Exclude specific non-profits',
          subFilters: subFiltersTypesNonProfits({ labelPrefix: 'to exclude' })
        },
        {
          id: 'is_known',
          type: 'availability',
          label: 'Is known',
          tooltip: 'Known non-profits',
          subFilters: []
        },
        {
          id: 'is_unknown',
          type: 'availability',
          label: 'Is unknown',
          tooltip: 'Unknown non-profits',
          subFilters: []
        }
      ]
    },
    {
      id: 'public_types',
      title: 'Public / Private',
      icon: '',
      tooltip: 'Public / Private values',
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
          tooltip: 'Include specific values',
          subFilters: subFiltersTypesPublicPrivate({ labelPrefix: 'to include' })
        },
        {
          id: 'is_not_any_of',
          type: 'availability',
          label: 'Is not any of',
          tooltip: 'Exclude specific values',
          subFilters: subFiltersTypesPublicPrivate({ labelPrefix: 'to exclude' })
        },
        {
          id: 'is_known',
          type: 'availability',
          label: 'Is known',
          tooltip: 'Known values',
          subFilters: []
        },
        {
          id: 'is_unknown',
          type: 'availability',
          label: 'Is unknown',
          tooltip: 'Unknown values',
          subFilters: []
        }
      ]
    },
    {
      id: 'subtypes',
      title: 'Subtypes',
      icon: '',
      tooltip: 'Company subtypes',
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
          tooltip: 'Include specific subtypes',
          subFilters: subFiltersTypesSubtypes({ labelPrefix: 'to include' })
        },
        {
          id: 'is_not_any_of',
          type: 'availability',
          label: 'Is not any of',
          tooltip: 'Exclude specific subtypes',
          subFilters: subFiltersTypesSubtypes({ labelPrefix: 'to exclude' })
        },
        {
          id: 'is_known',
          type: 'availability',
          label: 'Is known',
          tooltip: 'Known subtypes',
          subFilters: []
        },
        {
          id: 'is_unknown',
          type: 'availability',
          label: 'Is unknown',
          tooltip: 'Unknown subtypes',
          subFilters: []
        }
      ]
    },
    types()
  ]
}
