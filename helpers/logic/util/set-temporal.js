// Set temporal data for 'table-settings' & 'bulk-data-export' pages
export default ({ store }) =>
  ({ type, count, items, params }) => {
    if (store.state.temporal.type) return
    const output = { type, items, params }
    if (['on-page', 'row-selected'].includes(type)) output.count = String(items.length)
    else if (type === 'all-records') output.count = '10000'
    else if (type === 'first-records') output.count = String(count)
    store.commit('temporal/set', output)
  }
