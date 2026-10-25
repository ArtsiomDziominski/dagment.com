export default {
  '/companies/search/': [
    'Legal name',
    'Company number',
    'Status',
    'Jurisdiction',
    'Registration date',
    'Primary industry',
    'Size'
  ],
  '/companies/lists/': {
    List: 'name',
    Companies: 'total_objects',
    Description: 'description'
  },
  '/companies/lists/{list_number}/': [
    'Legal name',
    'Status',
    'Jurisdiction',
    'Registration date',
    'Primary industry',
    'Employees'
  ],
  '/companies/monitoring/updates/': {
    'Legal name': 'legal_entities.name',
    Jurisdiction: 'legal_entities.registry_location_name',
    'Monitoring status': 'status',
    Reports: ''
  },
  '/companies/monitoring/updates/reports/': {
    'Created on': 'created_on',
    'Legal name': 'legal_entities.name',
    Jurisdiction: 'legal_entities.registry_location_name',
    Updates: ''
  },
  '/companies/monitoring/new/reports/': {
    'Created on': 'created_on',
    Tracking: 'Monitoring',
    'New companies': 'New companies'
  },
  '/companies/monitoring/new/': {
    Name: 'name',
    'Monitoring status': 'status',
    Reports: ''
  },
  '/companies/history/search/': {
    Date: 'created_at',
    Query: 'query',
    Results: 'results'
  }
}
