export default {
  'Alternative names.Alternative names': [
    'selectStartsWithValueInput',
    'do_do_alternative_names',
    'alternative_name_types',
    'Name types'
  ],
  'Alternative names.Types': [
    'do_do_alternative_name_types',
    'alternative_name_types',
    'Name types'
  ],
  data: ['section', { type: 'domain' }],
  dates: ['section'],
  'Domain names': {
    param: 'do_do_domains[availability=][accuracy=]',
    fields: ['startsWith', 'valueInput']
  },
  Nameservers: {
    param: 'do_do_nameservers[availability=][accuracy=]',
    fields: ['startsWith', 'valueInput']
  },
  numberOfRecords: ['section'],
  Registrars: ['valueSelect', 'do_do_registrars', 'registrars', 'Registrars'],
  statuses: ['section'],
  TLD: ['valueSelect', 'do_do_tld', 'tld', 'TLD']
}
