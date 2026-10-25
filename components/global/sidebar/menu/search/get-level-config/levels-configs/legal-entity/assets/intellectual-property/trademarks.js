export default {
  addresses: ['section'],
  amount: ['section'],
  'Basis.Basis': ['valueSelect', 'ip_tm_basis', 'basis', 'Basis'],
  'Basis.Features.Features.Feature #1': ['ip_tm_basis_indicators', 'basis_indicator_types'],
  'Basis.Features.Types': ['ip_tm_basis_indicator_types', 'basis_indicator_types', 'Features'],
  classes: ['section', { status: true }],
  data: ['section', { type: 'trademark' }],
  dates: ['section'],
  events: ['section'],
  features: ['section'],
  identifiers: ['section'],
  jurisdictions: ['section', { type: 'trademark_registry_locations' }],
  Kinds: ['valueSelect', 'ip_tm_kinds', 'kinds', 'Kinds'],
  'Mark drawing': ['valueSelect', 'ip_tm_mark_drawing', 'mark_drawing', 'Mark drawing'],
  Names: {
    param: 'ip_tm_trademark_data[availability=][accuracy=][type=name_current]',
    fields: ['startsWith', 'valueInput']
  },
  numberOfRecords: ['section'],
  priorities: ['section'],
  'Register types': ['valueSelect', 'ip_tm_register_types', 'register_types', 'Register types'],
  specifications: ['section'],
  statuses: ['section'],
  types: ['section']
}
