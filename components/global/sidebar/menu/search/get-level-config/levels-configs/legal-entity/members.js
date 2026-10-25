export default {
  addresses: ['section'],
  'Capital.Amount of capital': {
    param:
      'le_mb_share_total_price[from=][to=][availability=][is_current=][type=][currency=][kind=][class=]',
    fields: [
      {
        type: 'select',
        paramPart: 'kind=',
        filtersKey: 'share_kinds',
        placeholderPart: 'Kinds'
      },
      {
        type: 'select',
        paramPart: 'type=',
        filtersKey: 'share_types',
        placeholderPart: 'Types'
      },
      {
        type: 'select',
        paramPart: 'class=',
        filtersKey: 'share_classes',
        placeholderPart: 'Classes'
      },
      {
        type: 'select',
        paramPart: 'currency=',
        filtersKey: 'share_currencies',
        placeholderPart: 'Currencies'
      },
      'currentAndHistorical',
      'valueInput'
    ]
  },
  'Capital.Amount of shares': {
    param:
      'le_mb_share_value[from=][to=][availability=][is_current=][type=][currency=][kind=][class=]',
    fields: [
      {
        type: 'select',
        paramPart: 'kind=',
        filtersKey: 'share_kinds',
        placeholderPart: 'Kinds'
      },
      {
        type: 'select',
        paramPart: 'type=',
        filtersKey: 'share_types',
        placeholderPart: 'Types'
      },
      {
        type: 'select',
        paramPart: 'class=',
        filtersKey: 'share_classes',
        placeholderPart: 'Classes'
      },
      {
        type: 'select',
        paramPart: 'currency=',
        filtersKey: 'share_currencies',
        placeholderPart: 'Currencies'
      },
      'currentAndHistorical',
      'valueInput'
    ]
  },
  'Capital.Classes': ['valueSelect', 'le_mb_share_classes', 'share_classes', 'Classes'],
  'Capital.Currencies': ['valueSelect', 'le_mb_share_currencies', 'share_currencies', 'Currencies'],
  'Capital.Data.Data': [
    'selectStartsWithValueInput',
    'le_mb_share_data',
    'share_data_types',
    'Data types'
  ],
  'Capital.Data.Types': ['le_mb_share_data_types', 'share_data_types', 'Data types'],
  'Capital.Dates.Dates.Date #1': ['le_mb_share', 'share_date_types'],
  'Capital.Dates.Types': ['le_mb_share_date_types', 'share_date_types', 'Date types'],
  'Capital.Kinds': ['valueSelect', 'le_mb_share_kinds', 'share_kinds', 'Share kinds'],
  'Capital.Par value': {
    param:
      'le_mb_share_par_value[from=][to=][availability=][is_current=][type=][currency=][kind=][class=]',
    fields: [
      {
        type: 'select',
        paramPart: 'kind=',
        filtersKey: 'share_kinds',
        placeholderPart: 'Kinds'
      },
      {
        type: 'select',
        paramPart: 'type=',
        filtersKey: 'share_types',
        placeholderPart: 'Types'
      },
      {
        type: 'select',
        paramPart: 'class=',
        filtersKey: 'share_classes',
        placeholderPart: 'Classes'
      },
      'currentAndHistorical',
      'valueInput'
    ]
  },
  'Contacts.Contacts': [
    'selectStartsWithValueInput',
    'le_mb_contacts',
    'contact_types',
    'Contact types'
  ],
  'Contacts.Data.Data': [
    'selectStartsWithValueInput',
    'le_mb_contact_data',
    'contact_data_types',
    'Data types'
  ],
  'Contacts.Data.Types': ['le_mb_contact_data_types', 'contact_data_types', 'Data types'],
  'Contacts.Types': ['le_mb_contact_types', 'contact_types', 'Contact types'],
  dataSource: ['section'],
  dates: ['section'],
  documents: ['section'],
  features: ['section'],
  Genders: ['valueSelect', 'le_mb_genders', 'genders', 'Genders'],
  identifiers: ['section'],
  'Legal entity types': ['valueSelect', 'le_mb_entity_types', 'entity_types', 'Entity types'],
  'Matching levels': ['valueSelect', 'le_mb_matching_levels', 'matching_levels', 'Levels'],
  names: ['section'],
  Nationalities: ['valueSelect', 'le_mb_nationalities', 'nationalities', 'Nationalities'],
  numberOfRecords: ['section'],
  'Ownership share.Dates.Dates.Date #1': ['le_mb_ownership_share', 'ownership_share_date_types'],
  'Ownership share.Dates.Types': [
    'le_mb_ownership_share_date_types',
    'ownership_share_date_types',
    'Date types'
  ],
  'Ownership share.Measures': [
    'valueSelect',
    'le_mb_ownership_share_measures',
    'ownership_share_measures',
    'Measures'
  ],
  'Ownership share.Ownership share': {
    param: 'le_mb_ownership_share[from=][to=][availability=][is_current=][type=][measure=]',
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
  'Ownership share.Types': ['le_mb_ownership_share_types', 'ownership_share_types', 'Types'],
  'Positions.Dates.Dates.Date #1': ['le_mb_position', 'position_date_types'],
  'Positions.Dates.Types': ['le_mb_position_date_types', 'position_date_types', 'Date types'],
  'Positions.Positions': ['valueSelect', 'le_mb_positions', 'positions', 'Positions'],
  Race: ['valueSelect', 'le_mb_race', 'race', 'Race'],
  'Rights and obligations.Dates.Dates.Date #1': [
    'le_mb_right_and_obligation',
    'right_and_obligation_date_types'
  ],
  'Rights and obligations.Dates.Types': [
    'le_mb_right_and_obligation_date_types',
    'right_and_obligation_date_types',
    'Date types'
  ],
  'Rights and obligations.Rights and obligations': [
    'valueSelect',
    'le_mb_rights_and_obligations',
    'rights_and_obligations',
    'Rights'
  ],
  'Roles.Dates.Dates.Date #1': ['le_mb_role', 'role_date_types'],
  'Roles.Dates.Types': ['le_mb_role_date_types', 'role_date_types', 'Date types'],
  'Roles.Roles': ['valueSelect', 'le_mb_roles', 'roles', 'Roles'],
  specifications: ['section'],
  types: ['section']
}
