import util from '@/helpers/logic/util/util'

export default {
  Date: {
    function: ({ item }) => {
      let tempValue = util.getSafe(() =>
        util.getDate(item.employees_number_dates, 'date_full', 'registration_actual', true)
      )
      if (!tempValue) {
        tempValue = util.getSafe(() =>
          item.employees_number_dates.find((e) => e.type === 'registration_actual')
        )
        if (tempValue) {
          tempValue = util.getSafe(() =>
            [tempValue.date_year, tempValue.date_quarter].filter((e) => e).join('-')
          )
        }
      }
      return tempValue
    },
    attrs: {
      classes: 'ws-nowrap'
    }
  },
  'Min. number': ({ item, $store }) =>
    util.getMatchingValue(
      item,
      'matching_employees_number_id',
      $store.LegalEntitiesEmployees,
      'number_from'
    ),
  'Max. number': ({ item, $store }) =>
    util.getMatchingValue(
      item,
      'matching_employees_number_id',
      $store.LegalEntitiesEmployees,
      'number_to'
    ),
  'Exact number': ({ item, $store }) =>
    util.getMatchingValue(
      item,
      'matching_employees_number_id',
      $store.LegalEntitiesEmployees,
      'number_exact'
    )
}
