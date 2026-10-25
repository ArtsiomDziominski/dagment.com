export default [
  {
    step: 'Address',
    name: 'addresses',
    keys: ['matching_location_id', 'name'],
    titles: ['Country, state, county, locality...', 'or Post code'],
    items: [[], null],
    fields: ['dynamicSelect', 'input'],
    requests: ['getLocations'],
    values: [[], '']
  },
  {
    step: 'Dates',
    name: 'dates',
    keys: ['type', 'from', 'to'],
    titles: ['Type', 'From', 'To'],
    items: [[{ id: 'built', name: 'Built' }], null, null],
    fields: ['single_select', 'datepicker', 'datepicker'],
    values: [[], '', '']
  },
  {
    step: 'Identifiers',
    name: 'identifiers',
    keys: ['type', 'identifier'],
    titles: ['Type', 'Identifier'],
    items: [[{ id: 'identification_number', name: 'PIN' }]],
    fields: ['single_select', 'input'],
    values: [[], '']
  },
  {
    step: 'Specifications',
    name: 'real_estate_specifications',
    keys: ['type', 'from', 'to', 'matching_measure_id'],
    titles: ['Type', 'From', 'To', 'Measure'],
    items: [
      [
        {
          id: 'parking_lot',
          name: 'Parking lots'
        },
        {
          id: 'buildings',
          name: 'Buildings'
        },
        {
          id: 'land_lots',
          name: 'Land lots'
        }
      ],
      null,
      null,
      'Measures'
    ],
    fields: ['select', 'number_input', 'number_input', 'select'],
    values: [[], '', '', []]
  }
]
