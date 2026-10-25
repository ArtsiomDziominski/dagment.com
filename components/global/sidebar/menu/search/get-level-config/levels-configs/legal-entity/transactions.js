export default {
  addresses: ['section'],
  amount: ['section'],
  authoritiesShort: ['section', { type: 'transaction' }],
  'Campaigns.Data.Data': [
    'selectStartsWithValueInput',
    'le_tr_campaign_data',
    'campaign_data_types',
    'Data types'
  ],
  'Campaigns.Data.Types': ['le_tr_campaign_data_types', 'campaign_data_types', 'Data types'],
  data: ['section', { type: 'transaction' }],
  dataSource: ['section'],
  dates: ['section'],
  documents: ['section'],
  features: ['section'],
  'Funding sources': ['valueSelect', 'le_tr_funding_sources', 'funding_sources', 'Funding sources'],
  'Grant categories': [
    'valueSelect',
    'le_tr_grant_categories',
    'grant_categories',
    'Grant categories'
  ],
  identifiers: ['section'],
  Laws: ['valueSelect', 'le_tr_laws', 'laws', 'Laws'],
  numberOfRecords: ['section'],
  participants: ['section'],
  placesOfBusiness: ['section'],
  productsAndServices: ['section'],
  Purposes: ['valueSelect', 'le_tr_purposes', 'purposes', 'Purposes'],
  specifications: ['section'],
  statuses: ['section'],
  types: ['section', { type: 'transaction_types' }]
}
