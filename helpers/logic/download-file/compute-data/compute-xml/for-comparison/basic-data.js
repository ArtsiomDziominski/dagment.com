// import util from '@/helpers/logic/util/util'

export default (headersIds, values) => {
  let result = ''
  for (const header of headersIds) {
    if (['jurisdiction', 'size', 'status'].includes(header)) {
      result += `<${header}>${values[header]}</${header}>`
    } else if (header === 'registration_date') {
      result += `<dates><date><type>Registration date</type><date_full>${values[header]}</date_full></date></dates>`
    }
  }
  return result
}
