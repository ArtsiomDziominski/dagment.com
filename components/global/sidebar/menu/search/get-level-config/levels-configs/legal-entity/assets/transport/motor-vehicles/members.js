export default {
  addresses: ['section'],
  'Contacts.Contacts': [
    'selectStartsWithValueInput',
    'am_mb_contacts',
    'contact_types',
    'Contact types'
  ],
  'Contacts.Data.Data': [
    'selectStartsWithValueInput',
    'am_mb_contact_data',
    'contact_data_types',
    'Data types'
  ],
  'Contacts.Data.Types': ['am_mb_contact_data_types', 'contact_data_types', 'Data types'],
  'Contacts.Types': ['am_mb_contact_types', 'contact_types', 'Contact types'],
  dataSource: ['section'],
  dates: ['section'],
  documents: ['section'],
  features: ['section'],
  Genders: ['valueSelect', 'am_mb_genders', 'genders', 'Genders'],
  identifiers: ['section'],
  'Legal entity types': ['valueSelect', 'am_mb_entity_types', 'entity_types', 'Entity types'],
  'Matching levels': ['valueSelect', 'am_mb_matching_levels', 'matching_levels', 'Levels'],
  names: ['section'],
  Nationalities: ['valueSelect', 'am_mb_nationalities', 'nationalities', 'Nationalities'],
  numberOfRecords: ['section'],
  'Operation types.Dates.Dates.Date #1': ['am_mb_operation', 'operation_type_date_types'],
  'Operation types.Dates.Types': [
    'am_mb_operation_type_date_types',
    'operation_type_date_types',
    'Date types'
  ],
  'Operation types.Operation types': [
    'valueSelect',
    'am_mb_operation_types',
    'operation_types',
    'Operation types'
  ],
  'Ownership share.Dates.Dates.Date #1': ['am_mb_ownership_share', 'ownership_share_date_types'],
  'Ownership share.Dates.Types': [
    'am_mb_ownership_share_date_types',
    'ownership_share_date_types',
    'Date types'
  ],
  'Ownership share.Measures': [
    'valueSelect',
    'am_mb_ownership_share_measures',
    'ownership_share_measures',
    'Measures'
  ],
  'Ownership share.Ownership share': {
    param: 'am_mb_ownership_share[from=][to=][availability=][is_current=][type=][measure=]',
    fields: [
      {
        type: 'select',
        paramPart: 'type=',
        filtersKey: 'ownership_share_types',
        placeholderPart: 'Specification'
      },
      {
        type: 'select',
        paramPart: 'measure=',
        filtersKey: 'ownership_share_measures',
        placeholderPart: 'Measures'
      },
      'currentAndHistorical',
      'valueInput'
    ]
  },
  'Ownership share.Types': ['am_mb_ownership_share_types', 'ownership_share_types', 'Types'],
  'Positions.Dates.Dates.Date #1': ['am_mb_position', 'position_date_types'],
  'Positions.Dates.Types': ['am_mb_position_date_types', 'position_date_types', 'Date types'],
  'Positions.Positions': ['valueSelect', 'am_mb_positions', 'positions', 'Positions'],
  Race: ['valueSelect', 'am_mb_race', 'race', 'Race'],
  'Roles.Dates.Dates.Date #1': ['am_mb_role', 'role_date_types'],
  'Roles.Dates.Types': ['am_mb_role_date_types', 'role_date_types', 'Date types'],
  'Roles.Roles': ['valueSelect', 'am_mb_roles', 'roles', 'Roles'],
  specifications: ['section'],
  types: ['section']
}
