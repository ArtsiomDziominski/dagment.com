export default {
  addresses: ['section'],
  Currencies: ['valueSelect', 'le_ac_accounting_currencies', 'accounting_currencies', 'Currencies'],
  data: ['section', { type: 'accounting' }],
  dates: ['section'],
  documents: ['section'],
  features: ['section'],
  identifiers: ['section'],
  Lines: ['valueSelect', 'le_ac_accounting_lines', 'accounting_lines', 'Lines'],
  Measures: ['valueSelect', 'le_ac_accounting_measures', 'accounting_measures', 'Measures'],
  numberOfRecords: ['section'],
  participants: ['section'],
  specifications: ['section'],
  statuses: ['section'],
  'Values.Value #1': {
    param:
      'le_ac_accounting_line_values[from=][to=][availability=][currency=][measure=][accounting_line=]',
    fields: [
      {
        type: 'select',
        paramPart: 'accounting_line=',
        filtersKey: 'accounting_lines',
        placeholderPart: 'Lines'
      },
      {
        type: 'select',
        paramPart: 'measure=',
        filtersKey: 'accounting_measures',
        placeholderPart: 'Measures types'
      },
      {
        type: 'select',
        paramPart: 'currency=',
        filtersKey: 'accounting_currencies',
        placeholderPart: 'Currencies'
      },
      'numberInput'
    ]
  }
}
