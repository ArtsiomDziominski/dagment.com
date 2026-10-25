import util from '@/helpers/logic/util/util'

export default (accounting) => {
  const dates = util.unique(
    accounting.flatMap((account) => account.items.map((item) => item.date.type_name))
  )
  const currencies = util.unique(
    accounting
      .flatMap((account) => account.items.map((item) => item.currency_name))
      .filter((a) => a)
  )
  const measures = util.unique(
    accounting.flatMap((account) => account.items.map((item) => item.measure_name)).filter((a) => a)
  )

  dates.sort()
  const datasets = getChartDatasets(accounting, dates)

  return {
    name: 'Balance sheet',
    headers: ['Line', ...dates],
    chart: {
      labels: dates,
      datasets,
      options: {
        plugins: {
          legend: {
            display: false
          }
        }
      }
    },
    items: accounting,
    options: {
      dates,
      currencies,
      measures
    }
  }
}

const getChartDatasets = (data = [], dates = []) => {
  const colors = ['#3585e4', '#49bc79', '#34428b', '#b03d3d']

  const datasets = data.map(({ type_name, items }, index) => {
    const points = dates.map((date) => {
      const found = items.find((item) => item.date.type_name === date)
      if (found) return found.accounting_lines[0]?.value || ''
      return ''
    })

    return {
      data: points,
      borderColor: colors[index],
      fill: false,
      cubicInterpolationMode: 'monotone',
      tension: 0.4
    }
  })

  return datasets
}
