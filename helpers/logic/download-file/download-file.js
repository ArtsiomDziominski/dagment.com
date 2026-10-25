import zipcelx from 'zipcelx'

import computeData from './compute-data/compute-data'
import siteConfig from '@/site-config'

export default (headersAndEntities, options) => {
  const { format } = options
  const filename = generateFilename(options)
  const data = computeData(format)(headersAndEntities, options)
  download(format, filename, data)
}

const generateFilename = ({ format, entityType }) => {
  const date = new Date()
  const year = date.getFullYear()
  const month = ('0' + (date.getMonth() + 1)).slice(-2)
  const day = ('0' + date.getDate()).slice(-2)
  const hours = date.getHours()
  const minutes = date.getMinutes()
  const exportDataTime = `${[year, month, day].join('-')}_${[hours, minutes].join('-')}`
  const domain = siteConfig.DOMAIN.replace('.', '_')

  if (format === 'xlsx') return `${domain}-${entityType}-${exportDataTime}`
  return `${domain}-${entityType}-${exportDataTime}.${format}`
}

const download = (format, filename, data) => {
  if (format === 'xlsx') return zipcelx({ filename, sheet: { data } })
  const hrefs = {
    csv: 'data:text/csv;charset=utf-8,%EF%BB%BF',
    json: 'data:text/json;charset=utf-8,',
    xml: 'data:text/plain;charset=utf-8,'
  }
  const href = hrefs[format] + encodeURIComponent(data)
  const event = new MouseEvent('click', {
    view: window,
    bubbles: true,
    cancelable: true
  })
  const link = document.createElement('a')
  link.href = href
  link.download = filename
  link.dispatchEvent(event)
}
