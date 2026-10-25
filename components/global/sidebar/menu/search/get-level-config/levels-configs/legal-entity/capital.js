export default {
  addresses: ['section'],
  'Amount of capital': {
    param:
      'le_sh_share_total_price[from=][to=][availability=][is_current=][type=][currency=][kind=][class=]',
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
      'numberInput'
    ]
  },
  'Amount of shares': {
    param:
      'le_sh_share_value[from=][to=][availability=][is_current=][type=][currency=][kind=][class=]',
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
      'numberInput'
    ]
  },
  Classes: ['valueSelect', 'le_sh_share_classes', 'share_classes', 'Share classes'],
  Currencies: ['valueSelect', 'le_sh_share_currencies', 'share_currencies', 'Currencies'],
  data: ['section', { type: 'share' }],
  dataSource: ['section'],
  dates: ['section'],
  documents: ['section'],
  features: ['section'],
  identifiers: ['section'],
  Kinds: ['valueSelect', 'le_sh_share_kinds', 'share_kinds', 'Share kinds'],
  numberOfRecords: ['section'],
  participants: ['section'],
  'Par value': {
    param:
      'le_sh_share_par_value[from=][to=][availability=][is_current=][type=][currency=][kind=][class=]',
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
      'numberInput'
    ]
  },
  specifications: ['section'],
  statuses: ['section'],
  types: ['section', { type: 'share_types', placeholder: 'Capital types' }]
}
