export default {
  addresses: ['section'],
  amount: ['section'],
  Brands: [
    'valueSelect',
    'le_ps_products_and_services_brands',
    'products_and_services_brands',
    'Brands'
  ],
  data: ['section', { type: 'products_and_services' }],
  dataSource: ['section'],
  dates: ['section'],
  documents: ['section'],
  features: ['section'],
  identifiers: ['section'],
  numberOfRecords: ['section'],
  participants: ['section'],
  Products: ['valueSelect', 'le_ps_products', 'products', 'Products'],
  'Quantity.Measures': [
    'valueSelect',
    'le_ps_products_and_services_quantity_measures',
    'products_and_services_quantity_measures',
    'Measures'
  ],
  'Quantity.Quantity': {
    param: 'le_ps_products_and_services_quantity[from=][to=][availability=][measure=]',
    fields: [
      {
        type: 'select',
        paramPart: 'type=',
        filtersKey: 'products_and_services_quantity_measures',
        placeholderPart: 'Measures'
      },
      'numberInput'
    ]
  },
  Services: ['valueSelect', 'le_ps_services', 'services', 'Services'],
  specifications: ['section'],
  statuses: ['section']
}
