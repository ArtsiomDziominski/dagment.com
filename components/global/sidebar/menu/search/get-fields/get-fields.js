import commonFields from './common-fields'
import computeFieldsConfig from './compute-fields-config'

import $util from '@/helpers/logic/util/util'

export default (key, configValue, filtersFromApi) => {
  const { fields, param } = Array.isArray(configValue)
    ? computeFieldsConfig(key, configValue)
    : configValue
  const computedFields = computeFields(fields, filtersFromApi)
  return { fields: computedFields, param }
}
const computeFields = (fields, filtersFromApi = {}) => {
  const computedFields = fields.map((field) =>
    typeof field === 'string' ? commonFields[field] : field
  )
  return computedFields.map((field) => {
    const { type, filtersKey, placeholder, placeholderPart } = field
    const output = { ...field }
    // let model

    // if (['date', 'number'].includes(type)) {
    //   model = ['', '']
    // }

    // if (!output.model) {
    //   output.model = model || ''
    // }

    if (filtersKey) {
      const items = filtersFromApi[filtersKey] || []
      output.items = items.map(({ id, type, name, matching_records, total_records }) => {
        let records
        if (!matching_records && !total_records) records = ''
        else records = `${matching_records} of ${total_records}`
        return {
          id: type || id,
          name: `<div class="flex j-between w-100 ws-nowrap">${$util.cutOffExcess(
            name
          )} <span class="fz-10 ml-15 selected-item-invisible">${records}</span></div>`
        }
      })
    }

    return output
  })
}
