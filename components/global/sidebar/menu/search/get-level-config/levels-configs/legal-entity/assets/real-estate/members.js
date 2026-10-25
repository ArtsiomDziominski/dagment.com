export default {
  addresses: ['section'],
  'Contacts.Contacts': [
    'selectStartsWithValueInput',
    're_mb_contacts',
    'contact_types',
    'Contact types'
  ],
  'Contacts.Data.Data': [
    'selectStartsWithValueInput',
    're_mb_contact_data',
    'contact_data_types',
    'Data types'
  ],
  'Contacts.Data.Types': ['re_mb_contact_data_types', 'contact_data_types', 'Data types'],
  'Contacts.Types': ['re_mb_contact_types', 'contact_types', 'Contact types'],
  dataSource: ['section'],
  dates: ['section'],
  documents: ['section'],
  features: ['section'],
  Genders: ['valueSelect', 're_mb_genders', 'genders', 'Genders'],
  identifiers: ['section'],
  'Legal entity types': ['valueSelect', 're_mb_entity_types', 'entity_types', 'Entity types'],
  'Matching levels': ['valueSelect', 're_mb_matching_levels', 'matching_levels', 'Levels'],
  names: ['section'],
  Nationalities: ['valueSelect', 're_mb_nationalities', 'nationalities', 'Nationalities'],
  numberOfRecords: ['section'],
  'Ownership share.Dates.Dates.Date #1': ['re_mb_ownership_share', 'ownership_share_date_types'],
  'Ownership share.Dates.Types': [
    're_mb_ownership_share_date_types',
    'ownership_share_date_types',
    'Date types'
  ],
  'Ownership share.Measures': [
    'valueSelect',
    're_mb_ownership_share_measures',
    'ownership_share_measures',
    'Measures'
  ],
  'Ownership share.Ownership share': {
    param: 're_mb_ownership_share[from=][to=][availability=][is_current=][type=][measure=]',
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
  'Ownership share.Types': ['re_mb_ownership_share_types', 'ownership_share_types', 'Types'],
  'Positions.Dates.Dates.Date #1': ['re_mb_position', 'position_date_types'],
  'Positions.Dates.Types': ['re_mb_position_date_types', 'position_date_types', 'Date types'],
  'Positions.Positions': ['valueSelect', 're_mb_positions', 'positions', 'Positions'],
  Race: ['valueSelect', 're_mb_race', 'race', 'Race'],
  'Roles.Dates.Dates.Date #1': ['re_mb_role', 'role_date_types'],
  'Roles.Dates.Types': ['re_mb_role_date_types', 'role_date_types', 'Date types'],
  'Roles.Roles': ['valueSelect', 're_mb_roles', 'roles', 'Roles'],
  specifications: ['section'],
  types: ['section']
}
