export default {
  addresses: ['section'],
  amount: ['section'],
  authoritiesShort: ['section', { type: 'inspections_and_violations' }],
  'Broken laws': ['valueSelect', 'le_iv_broken_laws', 'broken_laws', 'Laws'],
  data: ['section', { type: 'inspections_and_violations' }],
  dataSource: ['section'],
  dates: ['section'],
  documents: ['section'],
  features: ['section'],
  identifiers: ['section'],
  'Inspected objects': [
    'valueSelect',
    'le_iv_inspected_objects',
    'inspected_objects',
    'Inspected objects'
  ],
  'Inspections.Categories': [
    'valueSelect',
    'le_iv_inspection_categories',
    'inspection_categories',
    'Inspection categories'
  ],
  'Inspections.Types': ['le_iv_inspection_types', 'inspection_types', 'Inspection types'],
  numberOfRecords: ['section'],
  participants: ['section'],
  placesOfBusiness: ['section'],
  specifications: ['section'],
  statuses: ['section'],
  types: ['section', { type: 'inspections_and_violations_types' }],
  'Violations.Levels': [
    'valueSelect',
    'le_iv_violation_levels',
    'violation_levels',
    'Violation levels'
  ],
  'Violations.Types': ['le_iv_violation_types', 'violation_types', 'Violation types']
}
