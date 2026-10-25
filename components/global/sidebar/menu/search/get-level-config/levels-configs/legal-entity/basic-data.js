export default {
  addresses: ['section'],
  'Authorities.Registration authorities.Dates.Dates.Date #1': [
    'le_le_registration_authority',
    'registration_authority_date_types'
  ],
  'Authorities.Registration authorities.Dates.Types': [
    'le_le_registration_authority_date_types',
    'registration_authority_date_types',
    'Date types'
  ],
  'Authorities.Registration authorities.Locations': [
    'valueSelect',
    'le_le_registration_authority_locations',
    'registration_authority_locations',
    'Authority locations'
  ],
  'Authorities.Registration authorities.Registration authorities': {
    param: 'le_le_registration_authorities[availability=][location=]',
    fields: [
      {
        type: 'select',
        paramPart: 'location=',
        filtersKey: 'registration_authority_locations',
        placeholderPart: 'Locations'
      },
      {
        type: 'select',
        paramPart: 'value',
        filtersKey: 'registration_authorities',
        placeholderPart: 'Authorities'
      }
    ]
  },
  'Authorities.Tax authorities.Dates.Dates.Date #1': [
    'le_le_tax_authority',
    'tax_authority_date_types'
  ],
  'Authorities.Tax authorities.Dates.Types': [
    'le_le_tax_authority_date_types',
    'tax_authority_date_types',
    'Date types'
  ],
  'Authorities.Tax authorities.Locations': [
    'valueSelect',
    'le_le_tax_authority_locations',
    'tax_authority_locations',
    'Authority locations'
  ],
  'Authorities.Tax authorities.Tax authorities': {
    param: 'le_le_tax_authorities[availability=][location=]',
    fields: [
      {
        type: 'select',
        paramPart: 'location=',
        filtersKey: 'tax_authority_locations',
        placeholderPart: 'Locations'
      },
      {
        type: 'select',
        paramPart: 'value',
        filtersKey: 'tax_authorities',
        placeholderPart: 'Authorities'
      }
    ]
  },
  data: ['section', { type: 'legal_entity' }],
  dates: ['section'],
  'Employees.Dates.Dates.Date #1': ['le_le_employees_number', 'employees_number_date_types'],
  'Employees.Dates.Types': [
    'le_le_employees_number_date_types',
    'employees_number_date_types',
    'Date types'
  ],
  'Employees.Employees': {
    param: 'le_le_employees_number[availability=][is_current=]',
    fields: [
      {
        type: 'select',
        paramPart: 'value',
        filtersKey: 'employees_number',
        placeholderPart: 'Employees'
      },
      'currentAndHistorical'
    ]
  },
  features: ['section'],
  'Industries.Dates.Dates.Date #1': ['le_le_industry', 'industry_date_types'],
  'Industries.Dates.Types': ['le_le_industry_date_types', 'industry_date_types', 'Date types'],
  'Industries.Features.Data.Data': [
    'selectStartsWithValueInput',
    'le_le_industry_indicator_data',
    'industry_indicator_data_types',
    'Data types'
  ],
  'Industries.Features.Data.Types': [
    'le_le_industry_indicator_data_types',
    'industry_indicator_data_types',
    'Data types'
  ],
  'Industries.Features.Dates.Dates.Date #1': [
    'le_le_industry_indicator',
    'industry_indicator_date_types'
  ],
  'Industries.Features.Dates.Types': [
    'le_le_industry_indicator_date_types',
    'industry_indicator_date_types',
    'Date types'
  ],
  'Industries.Features.Features.Feature #1': [
    'le_le_industry_indicators',
    'industry_indicator_types'
  ],
  'Industries.Features.Types': [
    'le_le_industry_indicator_types',
    'industry_indicator_types',
    'Indicator types'
  ],
  'Industries.Industries': ['valueSelect', 'le_le_industries', 'industries', 'Industries'],
  jurisdictions: ['section', { type: 'registry_locations' }],
  'Legislation.Dates.Dates.Date #1': ['le_le_legislation', 'legislation_date_types'],
  'Legislation.Dates.Types': [
    'le_le_legislation_date_types',
    'legislation_date_types',
    'Date types'
  ],
  'Legislation.Legislation': ['valueSelect', 'le_le_legislation', 'legislation', 'Legislation'],
  names: ['section', { dates: true }],
  'Sizes.Dates.Dates.Date #1': ['le_le_types_by_size', 'types_by_size_date_types'],
  'Sizes.Dates.Types': ['le_le_types_by_size_date_types', 'types_by_size_date_types', 'Date types'],
  'Sizes.Sizes': {
    param: 'le_le_types_by_size[availability=][is_current=]',
    fields: [
      {
        type: 'select',
        paramPart: 'value',
        filtersKey: 'types_by_size',
        placeholderPart: 'Sizes'
      },
      'currentAndHistorical'
    ]
  },
  specifications: ['section'],
  statuses: ['section'],
  'Types.Durations': ['valueSelect', 'le_le_duration_types', 'duration_types', 'Durations'],
  'Types.Kinds': ['valueSelect', 'le_le_kinds', 'kinds', 'Kinds'],
  'Types.Limited / Unlimited.Limited / Unlimited': [
    'valueSelect',
    'le_le_private_company_types',
    'private_company_types',
    'Values'
  ],
  'Types.Non-profits': ['valueSelect', 'le_le_nonprofit_types', 'nonprofit_types', 'Non-profits'],
  'Types.Public / Private.Public / Private': [
    'valueSelect',
    'le_le_public_types',
    'public_types',
    'Values'
  ],
  'Types.Subtypes': ['valueSelect', 'le_le_subtypes', 'subtypes', 'Subtypes'],
  types: ['section']
}
