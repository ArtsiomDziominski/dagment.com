// const datepickerWithSelect = [
//   {
//     id: '_dates',
//     type: 'select',
//     label: 'Select date format',
//     tooltip: '',
//     placeholder: 'Select date format',
//     preSelection: 0,
//     options: [
//       {
//         id: 'dates_full',
//         name: 'Exact date'
//       },
//       {
//         id: 'dates_years',
//         name: 'Year'
//       }
//     ],
//     validations: []
//   },
//   [
//     {
//       id: ':from',
//       type: 'datepicker',
//       label: 'From',
//       placeholder: 'From',
//       format: {
//         dates_full: {
//           format: 'yyyy-MM-dd',
//           minimumView: 'day'
//         },
//         dates_years: {
//           format: 'yyyy',
//           minimumView: 'year'
//         }
//       }
//     },
//     {
//       id: ':to',
//       type: 'datepicker',
//       label: 'To',
//       placeholder: 'To',
//       format: {
//         dates_full: {
//           format: 'yyyy-MM-dd',
//           minimumView: 'day'
//         },
//         dates_years: {
//           format: 'yyyy',
//           minimumView: 'year'
//         }
//       }
//     }
//   ]
// ]

import mockFilters from '~/helpers/data/mock/mock-filters'

const datepickerWithSelect = [
  {
    id: '_dates',
    type: 'datepickerSelect',
    label: 'Select date format',
    tooltip: 'Select how the date will be displayed',
    placeholder: 'Select date format',
    datepicker: [
      {
        id: ':from',
        type: 'datepicker',
        label: 'From',
        placeholder: 'From',
        format: {
          dates_full: {
            format: 'yyyy-MM-dd',
            minimumView: 'day'
          },
          dates_years: {
            format: 'yyyy',
            minimumView: 'year'
          }
        }
      },
      {
        id: ':to',
        type: 'datepicker',
        label: 'To',
        placeholder: 'To',
        format: {
          dates_full: {
            format: 'yyyy-MM-dd',
            minimumView: 'day'
          },
          dates_years: {
            format: 'yyyy',
            minimumView: 'year'
          }
        }
      }
    ]
  }
]

const currentAndHistorical = [
  {
    id: 'is_current',
    type: 'select',
    label: 'Current and historical',
    isSearch: false,
    tooltip: '',
    placeholder: 'Current and historical',
    options: [
      {
        id: '',
        name: 'Current and historical'
      },
      {
        id: 'true',
        name: 'Current'
      },
      {
        id: 'false',
        name: 'Historical'
      }
    ],
    validations: []
  }
]

const dateType = [
  {
    id: 'type',
    type: 'select',
    label: 'Data types',
    isSearch: false,
    tooltip: '',
    placeholder: 'Data types',
    options: [],
    validations: []
  }
]

function getDateType({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'type',
      type: 'select',
      label: `Data types ${labelPrefix}`,
      isSearch: false,
      tooltip: '',
      placeholder: `Data types ${labelPrefix}`,
      options: [],
      validations: []
    }
  ]
}

const startsWith = [
  {
    id: 'accuracy',
    type: 'select',
    label: 'Starts with',
    tooltip: '',
    placeholder: 'Starts with',
    options: [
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
    validations: []
  }
]

const fieldYesNo = [
  {
    id: 'value',
    type: 'select',
    label: 'Values to include',
    isSearch: false,
    tooltip: '',
    placeholder: 'Values to include',
    options: [
      {
        id: '',
        name: 'Any'
      },
      {
        id: 'true',
        name: 'Yes'
      },
      {
        id: 'false',
        name: 'No'
      }
    ],
    validations: []
  }
]

const inputValue = [
  {
    id: 'value',
    type: 'input',
    label: 'Values to include',
    tooltip: '',
    placeholder: 'Values to include',
    prependInner: 'search',
    validations: []
  }
]

function getInputValue({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'value',
      type: 'input',
      label: `Values ${labelPrefix}...`,
      tooltip: '',
      placeholder: `Values ${labelPrefix}...`,
      prependInner: 'search',
      validations: []
    }
  ]
}

const dataTypes = [
  {
    id: 'type',
    type: 'select',
    label: 'Data types',
    isSearch: true,
    tooltip: '',
    placeholder: 'Data types',
    options: mockFilters.le_legal_entities.participant_specification_data_types,
    validations: []
  }
]

function getComponentTypes({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'value',
      type: 'select',
      label: `Component types ${labelPrefix}`,
      isSearch: false,
      tooltip: '',
      placeholder: `Component types ${labelPrefix}`,
      multiple: true,
      excludeFromOtherAvailability: true,
      options: mockFilters.le_legal_entities.identifier_address_component_types || [],
      validations: []
    }
  ]
}

const inputFromTo = [
  [
    {
      id: ':from',
      type: 'input',
      label: 'From',
      tooltip: '',
      placeholder: 'From',
      inputType: 'number',
      step: 0.01,
      validations: []
    },
    {
      id: ':to',
      type: 'input',
      label: 'To',
      tooltip: '',
      placeholder: 'To',
      inputType: 'number',
      step: 0.01,
      validations: []
    }
  ]
]

export default {
  datepickerWithSelect,
  currentAndHistorical,
  dateType,
  getDateType,
  startsWith,
  fieldYesNo,
  inputValue,
  getInputValue,
  dataTypes,
  getComponentTypes,
  inputFromTo
}
