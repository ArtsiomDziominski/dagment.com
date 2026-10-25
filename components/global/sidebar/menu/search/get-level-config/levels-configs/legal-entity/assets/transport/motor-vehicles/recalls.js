export default {
  addresses: ['section'],
  authoritiesShort: ['section'],
  Consequences: {
    param: `am_rc_consequences[availability=][accuracy=]`,
    fields: ['startsWith', 'valueInput']
  },
  'Correctives.Correctives': {
    param: `am_rc_correctives[availability=][accuracy=]`,
    fields: ['startsWith', 'valueInput']
  },
  'Correctives.Types': [
    'valueSelect',
    'am_rc_corrective_types',
    'corrective_types',
    'Corrective types'
  ],
  data: ['section', { type: 'recall' }],
  dataSource: ['section'],
  dates: ['section'],
  documents: ['section'],
  features: ['section'],
  identifiers: ['section'],
  numberOfRecords: ['section'],
  participants: ['section'],
  specifications: ['section'],
  statuses: ['section']
}
