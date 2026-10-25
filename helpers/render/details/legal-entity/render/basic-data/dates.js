export default ({ items, headers }) => {
  const fields = headers.map((a) => {
    const found = items.find((b) => b.type_name === a)
    if (found) {
      const { date_full, date_year, date_month, date_day } = found
      const date = date_full || date_year
      if (date) return `<div class="ws-nowrap">${String(date).split(' ')[0]}</div>`
      return `<div class="ws-nowrap">${[date_month, date_day].filter((a) => a).join('-')}</div>`
    }
    return ''
  })

  return [{ fields, dropdown: [] }]
}
