export default {
  addresses: ['section'],
  data: ['section', { type: 'branch' }],
  dataSource: ['section'],
  dates: ['section'],
  'Employees.Dates.Dates.Date #1': ['le_br_employees_number', 'employees_number_date_types'],
  'Employees.Dates.Types': [
    'le_br_employees_number_date_types',
    'employees_number_date_types',
    'Date types'
  ],
  'Employees.Employees': {
    param: 'le_br_employees_number[availability=][is_current=]',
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
  identifiers: ['section'],
  'Industries.Dates.Dates.Date #1': ['le_br_industry', 'industry_date_types'],
  'Industries.Dates.Types': ['le_br_industry_date_types', 'industry_date_types', 'Date types'],
  'Industries.Features.Data.Data': [
    'selectStartsWithValueInput',
    'le_br_industry_indicator_data',
    'industry_indicator_data_types',
    'Data types'
  ],
  'Industries.Features.Data.Types': [
    'le_br_industry_indicator_data_types',
    'industry_indicator_data_types',
    'Data types'
  ],
  'Industries.Features.Dates.Dates.Date #1': [
    'le_br_industry_indicator',
    'industry_indicator_date_types'
  ],
  'Industries.Features.Dates.Types': [
    'le_br_industry_indicator_date_types',
    'industry_indicator_date_types',
    'Date types'
  ],
  'Industries.Features.Features.Feature #1': [
    'le_br_industry_indicators',
    'industry_indicator_types'
  ],
  'Industries.Features.Types': [
    'le_br_industry_indicator_types',
    'industry_indicator_types',
    'Indicator types'
  ],
  'Industries.Industries': ['valueSelect', 'le_br_industries', 'industries', 'Industries'],
  names: ['section', { dates: true }],
  numberOfRecords: ['section'],
  participants: ['section'],
  productsAndServices: ['section'],
  specifications: ['section'],
  statuses: ['section'],
  types: ['section', { type: 'branch_types' }]
}
