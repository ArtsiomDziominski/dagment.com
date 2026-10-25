import renderUtil from '@/helpers/logic/util/render'

export default ({ items, headers, relevances }) =>
  items.map((a) => {
    const result = []

    for (const header of headers) {
      if (header === 'Relevance') result.push(relevances[a.is_current])
      else if (header === 'Status') result.push(renderUtil.computeStatus(a))
      else result.push('')
    }

    return { fields: result, dropdown: [] }
  })
