import computeCSV from './compute-csv'
import computeXLSX from './compute-xlsx'
import computeJSON from './compute-json/compute-json'
import computeXML from './compute-xml/compute-xml'

const formats = {
  csv: computeCSV,
  xlsx: computeXLSX,
  json: computeJSON,
  xml: computeXML
}
export default (format) => (headersAndEntities, options) => {
  return formats[format](headersAndEntities, options)
}
