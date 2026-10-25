const defaultSorts = [
  {
    id: '+le_le_identification_numbers',
    name: 'Company number'
  },
  {
    id: '+le_le_employees_number_names[is_current=]',
    name: 'Employees'
  },
  {
    id: '+le_le_registry_location_names',
    name: 'Jurisdiction'
  },
  {
    id: '+le_le_names[type=][is_current=]',
    name: 'Legal name'
  },
  {
    id: '+le_le_dates_full[type=legal_entity_registration_actual][is_current=]',
    name: 'Registration date'
  },
  {
    id: '+le_le_type_by_size_names[is_current=]',
    name: 'Size'
  },
  {
    id: '+le_le_status_names[is_current=]',
    name: 'Status'
  }
]
export default {
  counts: ['50', '100', '250', '500'],
  sorts: {
    accounting: defaultSorts,
    facility: defaultSorts,
    legal_entity: defaultSorts,
    permit: defaultSorts,
    inspection: defaultSorts,
    violation: defaultSorts,
    transaction: defaultSorts,
    mergers_and_acquisitions: defaultSorts,
    member: [
      {
        id: '+le_mb_dates_year[type=individual_date_of_birth_actual][is_current=]',
        name: 'Birth year'
      },
      {
        id: '+le_mb_names[type=individual_first_name]',
        name: 'First name'
      },
      {
        id: '+le_mb_names[type=individual_last_name]',
        name: 'Last name'
      },
      {
        id: '+le_mb_names[type=mixed_name]',
        name: 'Name'
      },
      {
        id: '+le_mb_position_names[is_current=]',
        name: 'Position'
      }
    ],
    real_estate: [
      {
        id: '+re_re_type_names',
        name: 'Type'
      },
      {
        id: '+re_sl_dates_full[type=sale_actual][is_current=]',
        name: 'Sale date'
      },
      {
        id: '+re_sl_amounts[type=amount_total][currency=]',
        name: 'Sale amount'
      }
    ]
  }
}
