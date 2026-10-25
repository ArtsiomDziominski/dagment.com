import detailsUtil from '@/helpers/render/details/details-util'

export default ({ items, headers, options, relevances }) => {
  // TODO
  const { dates } = options
  const { getValue } = detailsUtil

  return items.map((a) => {
    const result = []
    const { participants } = a
    const bank = findBank(participants)

    for (const header of headers) {
      if (header === 'Account') result.push(a.identifiers?.[0]?.original_identifier)
      else if (header === 'Type') result.push(a.account_type_name)
      else if (header === 'Currency') result.push(a.currency_name)
      else if (header === 'Bank') result.push(a.original_identification_number)
      else if (header === 'Bank address')
        result.push(a.participant_addresses?.[0]?.participant_address_components || '')
      else if (header === 'SWIFT / BIC') result.push(getSwiftBic(bank, a.participant_identifiers))
      else if (dates.includes(header)) result.push(getValue(a.dates, header))
      else if (header === 'Relevance') result.push(relevances[a.is_current])
      else result.push('')
    }

    return { fields: result, dropdown: [] }
  })
}

const findBank = (participants = []) => {
  const participant = participants.find((a) => a.participant_roles.find((b) => b.role === 'bank'))
  return participant || null
}
const getSwiftBic = (bank, participant_identifiers = []) => {
  if (!bank) return ''
  const found =
    bank.participant_identifiers?.find((a) => a.type === 'swift' && a.is_current === true) || null
  if (found) return found.original_identifier
  return ''
}
