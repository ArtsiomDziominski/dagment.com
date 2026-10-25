// import util from '@/helpers/logic/util/util'

export default ({ items, headers }) =>
  items.map((a) => {
    const result = []

    for (const header of headers) {
      if (header === 'Identifier') result.push(a.original_identifier)
      else if (header === 'Type') result.push(a.type_name)
      else if (header === 'Place of assignment')
        result.push(
          a.addresses?.find((b) => b.type === 'assignment_jurisdiction')?.location_html || ''
        )
      else if (header === 'Authority') result.push('')
      else result.push('')
    }

    return { fields: result, dropdown: [] }
  })
