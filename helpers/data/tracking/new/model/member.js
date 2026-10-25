export default [
  {
    step: 'Addresses',
    name: 'addresses',
    keys: ['matching_location_id', 'name'],
    titles: ['Country, state, county, locality...', 'or Post code'],
    items: [[], null],
    fields: ['dynamicSelect', 'input'],
    requests: ['getLocations'],
    values: [[], '']
  },
  {
    step: 'Contacts',
    name: 'contacts',
    keys: ['type', 'contact'],
    titles: ['Type', 'Contact'],
    items: [
      [
        {
          id: 'phone',
          name: 'Phone'
        },
        {
          id: 'email',
          name: 'E-mail'
        },
        {
          id: 'website',
          name: 'Website'
        },
        {
          id: 'fax',
          name: 'Fax'
        }
      ],
      null
    ],
    fields: ['single_select', 'input'],
    values: [[], '']
  },
  {
    step: 'Dates',
    name: 'dates',
    keys: ['type', 'from', 'to'],
    titles: ['Type', 'From', 'To'],
    items: [
      [
        {
          name: 'Date of birth',
          id: 'date_of_birth'
        }
      ],
      null,
      null
    ],
    fields: ['single_select', 'datepicker', 'datepicker'],
    values: [[], '', '']
  },
  {
    step: 'Identifiers',
    name: 'identifiers',
    keys: ['type', 'identifier'],
    titles: ['Type', 'Identifier'],
    items: [
      [
        {
          name: 'Company number',
          id: 'company_number'
        }
      ],
      null
    ],
    fields: ['single_select', 'input'],
    values: [[], '']
  },
  {
    step: 'Name',
    name: 'names',
    keys: ['type', 'name'],
    titles: ['Type', 'Name'],
    items: [
      [
        { id: 'first_name,last_name,full_name,mixed_name', name: 'Individual name' },
        {
          id: 'legal_name_clean,legal_name_short,legal_name_full,trade_name,mixed_name,legal_name_mixed',
          name: 'Business name'
        }
      ]
    ],
    fields: ['single_select', 'input'],
    values: [[], '']
  }
]
