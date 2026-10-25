export default ({ items, headers }) =>
  items.map((a) => {
    const result = []

    for (const header of headers) {
      if (header === 'Type') result.push(a.type)
      else if (header === 'Contact') result.push(a.contact)
      else result.push('')
    }

    return { fields: result, dropdown: [] }
  })
