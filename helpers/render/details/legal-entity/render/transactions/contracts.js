import detailsUtil from '@/helpers/render/details/details-util'
import util from '~/helpers/logic/util/util'

export default ({ items, headers, options }) => {
  const { dates, amounts, transactionsData, roles } = options
  const { getValue, getDateValue, getParticipantName } = detailsUtil
  const { convNameToKey } = util

  return items.map((a) => {
    const result = []
    for (const header of headers) {
      if (dates.includes(header)) result.push(getDateValue(a.dates, header))
      else if (amounts.includes(header)) result.push(getValue(a.amounts, header))
      else if (header === 'Products / Services')
        result.push(
          a.products_and_services?.[0]?.service_name || a.products_and_services?.[0]?.product_name
        )
      else if (transactionsData.includes(header)) result.push(getValue(a.transaction_data, header))
      else if (roles.includes(header)) result.push(getParticipantName(a.participants, convNameToKey(header)))
      else if (header === 'Status') result.push(a.statuses?.[0]?.status_name)
      else result.push('')
    }

    return { fields: result, dropdown: [] }
  })
}
