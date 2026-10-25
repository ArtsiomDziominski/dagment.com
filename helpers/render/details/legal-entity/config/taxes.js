import util from '@/helpers/logic/util/util'

export default (taxes) => {
  const dates = util.unique(
    taxes
      .map((tax) => tax.items.map((item) => item.dates.map((date) => date.type_name)).flat())
      .flat()
  )
  const amounts = util.unique(
    taxes
      .map((tax) => tax.items.map((item) => item.amounts.map((amount) => amount.type_name)).flat())
      .flat()
  )
  dates.sort()

  const datasets = getChartDatasets(taxes, dates)

  return {
    name: 'Taxes',
    headers: ['Tax', ...dates, ...amounts, 'Authority', 'Exemptions'],
    chart: {
      labels: dates,
      datasets
    },
    items: taxes,
    counts: ['10', '50'],
    options: {
      dates,
      amounts
    }
  }
}

const getChartDatasets = (data = [], dates = []) => {
  const colors = ['#3585e4', '#49bc79']

  const datasets = data.map(({ type_name, items }, index) => {
    const points = dates.map((date) => {
      const found = items.find((item) => item.dates.find(({ type_name }) => type_name === date))
      if (found) return found.amounts[0]?.value || ''
      return ''
    })

    return {
      label: type_name,
      data: points,
      borderColor: colors[index],
      fill: false,
      cubicInterpolationMode: 'monotone',
      tension: 0.4
    }
  })

  return datasets
}
