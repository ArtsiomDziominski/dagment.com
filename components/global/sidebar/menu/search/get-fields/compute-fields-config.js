const createSelectField = (paramPart, filtersKey, placeholderPart) => ({
  type: 'select',
  paramPart,
  filtersKey,
  placeholderPart
})

const configs = {
  amount: ([param]) => ({
    param: `${param}[availability=][from=][to=][type=][currency=][payment_method=][amount_status=]`,
    fields: [
      createSelectField('type=', 'amount_types', 'Amount types'),
      createSelectField('currency=', 'amount_currencies', 'Currencies'),
      createSelectField('payment_method=', 'amount_payment_methods', 'Payment methods'),
      createSelectField('amount_status=', 'amount_statuses', 'Statuses'),
      'numberInput'
    ]
  }),
  authority: ([param]) => ({
    param: `${param}[availability=][location=]`,
    fields: [
      // TODO Set bound to 2 fields in search
      createSelectField('location=', 'identifier_authority_locations', 'Locations'),
      createSelectField('value', 'identifier_authorities', 'Authorities')
    ]
  }),
  date: ([param, filtersKey]) => ({
    // [date_format=] is custom part, only for determine date_type '${param}_dates_full' or '${param}_dates_years'
    // and will be deleted before filter request
    param: `${param}[date_format=][from=][to=][availability=][is_current=][type=]`,
    fields: [
      createSelectField('type=', filtersKey, 'Date types'),
      {
        type: 'select',
        paramPart: 'date_format=',
        model: 'dates_full',
        isSingle: true,
        isStable: true,
        items: [
          {
            id: 'dates_full',
            name: 'Exact date'
          },
          {
            id: 'dates_years',
            name: 'Year'
          }
        ],
        placeholder: 'Select date format'
      },
      {
        type: 'date',
        paramPart: 'value'
      }
    ]
  }),
  feature: ([param, filtersKey]) => ({
    param: `${param}[availability=][is_current=][type=]`,
    fields: [
      createSelectField('type=', filtersKey, 'Features'),
      'currentAndHistorical',
      'yesOrNoSelect'
    ]
  }),
  location: ([param, addressFiltersKey, locationsFiltersKey]) => ({
    param: `${param}[availability=][is_current=][type=]`,
    fields: [
      createSelectField('type=', addressFiltersKey, 'Address types'),
      'currentAndHistorical',
      {
        type: 'select',
        paramPart: 'value',
        filtersKey: locationsFiltersKey,
        placeholderPart: 'Locations'
      }
    ]
  }),
  status: ([param]) => ({
    param: `${param}[availability=][is_current=]`,
    fields: [createSelectField('value', 'statuses', 'Statuses'), 'currentAndHistorical']
  }),
  specification: ([param, typeFiltersKey, measureFiltersKey]) => ({
    param: `${param}[from=][to=][availability=][is_current=][type=][measure=]`,
    fields: [
      createSelectField('type=', typeFiltersKey, 'Specification types'),
      createSelectField('measure=', measureFiltersKey, 'Measures'),
      'currentAndHistorical',
      'numberInput'
    ]
  }),
  selectStartsWithValueInput: ([param, filtersKey, placeholderPart]) => ({
    param: `${param}[availability=][accuracy=][type=]`,
    fields: [createSelectField('type=', filtersKey, placeholderPart), 'startsWith', 'valueInput']
  }),
  type: ([param, filtersKey, placeholderPart = 'Address types']) => {
    const isAddressTypes = filtersKey.includes('address_types')
    const output = {
      param: `${param}${
        isAddressTypes ? '[availability=][is_current=][type=]' : '[availability=]'
      }`,
      fields: [createSelectField(isAddressTypes ? 'type=' : 'value', filtersKey, placeholderPart)]
    }

    if (isAddressTypes) output.fields.push('currentAndHistorical')

    return output
  },
  valueSelect: ([param, filtersKey, placeholderPart]) => ({
    param: `${param}[availability=]`,
    fields: [createSelectField('value', filtersKey, placeholderPart)]
  })
}

const computeType = (optionKey, configValue) => {
  const pairs = {
    'Dates.Date #1': 'date',
    'Components.Component #1': 'component',
    'Features.Feature #1': 'feature',
    'Specifications.Specification #1': 'specification',
    'Amounts.Amounts': 'amount',
    'Authorities.Authorities': 'authority',
    'Statuses.Statuses': 'status',
    'Identifiers.Identifiers': 'identifier',
    Locations: 'location',
    Types: 'type'
  }

  if (configValue.some((a) => ['valueSelect', 'selectStartsWithValueInput'].includes(a))) {
    const [optionType] = configValue
    const type = ['valueSelect', 'selectStartsWithValueInput'].find((a) => a === optionType)
    if (type) return type
  }

  const key = Object.keys(pairs).find((key) => optionKey.includes(key))
  return pairs[key]
}

export default (optionKey, configValue) => {
  const type = computeType(optionKey, configValue)
  if (!type) return configValue

  const [, ...args] = configValue
  if (['valueSelect', 'selectStartsWithValueInput'].includes(type)) {
    return configs[type](args)
  } else if (type === 'component') {
    return configs.selectStartsWithValueInput([...configValue, 'Component types'])
  } else if (type === 'identifier') {
    return configs.selectStartsWithValueInput([...configValue, 'Identifier types'])
  }
  return configs[type](configValue)
}
