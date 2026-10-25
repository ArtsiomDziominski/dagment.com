export default {
  datepicker: {
    type: 'date',
    paramPart: 'value'
  },
  numberInput: {
    // TODO: Add config for values step
    type: 'number',
    paramPart: 'value'
  },
  valueInput: {
    type: 'input',
    paramPart: 'value',
    placeholderPart: 'Values'
  },
  yesOrNoSelect: {
    type: 'select',
    isSingle: true,
    paramPart: 'value',
    items: [
      {
        id: 'true',
        name: 'Yes'
      },
      {
        id: 'false',
        name: 'No'
      }
    ],
    placeholderPart: 'Values'
  },
  currentAndHistorical: {
    type: 'select',
    isSingle: true,
    isStable: true,
    paramPart: 'is_current=',
    items: [
      {
        id: 'currentAndHistorical',
        name: 'Current and historical'
      },
      {
        id: '1',
        name: 'Current'
      },
      {
        id: '0',
        name: 'Historical'
      }
    ],
    placeholder: 'Current and historical'
  },
  startsWith: {
    type: 'select',
    isSingle: true,
    paramPart: 'accuracy=',
    items: [
      {
        id: 'exact',
        name: 'Exact'
      },
      {
        id: 'start_with',
        name: 'Starts with'
      },
      {
        id: 'includes',
        name: 'Includes'
      }
    ],
    placeholder: 'Starts with'
  }
}
