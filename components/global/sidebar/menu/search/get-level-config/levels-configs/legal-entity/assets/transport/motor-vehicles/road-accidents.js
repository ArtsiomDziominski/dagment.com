export default {
  'Accident parties': [
    'valueSelect',
    'am_ra_accident_parties',
    'accident_parties',
    'Accident parties'
  ],
  'Accident reasons': {
    param: 'am_ra_accident_reasons[availability=][accuracy=]',
    fields: ['startsWith', 'valueInput']
  },
  addresses: ['section'],
  amount: ['section'],
  'Broker laws': ['valueSelect', 'am_ra_broken_laws', 'broken_laws', 'Broken laws'],
  'Damages.Damaged areas.': ['valueSelect', 'am_ra_damaged_area', 'damaged_area', 'Damaged areas'],
  'Damages.Damaged levels.': [
    'valueSelect',
    'am_ra_damage_levels',
    'damage_levels',
    'Damage levels'
  ],
  'Damages.Damages.': {
    param: 'am_ra_damages[availability=][accuracy=]',
    fields: ['startsWith', 'valueInput']
  },
  data: ['section', { type: 'sale' }],
  dataSource: ['section'],
  dates: ['section'],
  documents: ['section'],
  features: ['section'],
  identifiers: ['section'],
  'Movements.Directors': [
    'valueSelect',
    'am_ra_movement_directions',
    'movement_directions',
    'Movement directions'
  ],
  'Movements.Types': ['valueSelect', 'am_ra_movement_types', 'movement_types', 'Movement types'],
  numberOfRecords: ['section'],
  participants: ['section'],
  specifications: ['section'],
  statuses: ['section']
}
