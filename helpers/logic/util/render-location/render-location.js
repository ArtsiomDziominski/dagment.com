import countryCodes from './country-codes'
import getCountryFlag from './get-country-flag'
// May have one of two types html/text

const hongKong = {
  id: 477,
  location_type_id: '14',
  uri: 'hong-kong',
  language_id: 41,
  name: 'Hong Kong',
  flag: '<svg class="svg-flag">\n      <use xlink:href="/flags.svg#f-hk" />\n    </svg>',
  countryCode: 'hk'
}
export default ({ store, $entity, localePath }) =>
  (id, name, uri, type = 'html') => {
    const locationsWithFlags = [...store.state.uno.Countries, hongKong]
    const entity = $entity()
    const entityType = entity?.type || 'legal_entity'
    const locationId = Number(id)
    const countryCode = countryCodes[locationId]
    const flag = getCountryFlag(countryCode)
    const href = computeHref(entityType, uri, id, localePath)
    const parent = getParent(entityType, countryCode, flag, locationsWithFlags, localePath)

    if (type === 'text') return computeTextType(name, parent)
    if (type === 'html')
      return computeHtmlType({ href, flag, parent, name, locationId, locationsWithFlags })
    if (type === 'decompose')
      return {
        text: computeTextType(name, parent),
        html: computeHtmlType({ href, flag, parent, name, locationId, locationsWithFlags })
      }
  }

const computeHref = (entityType, uri, id, localePath) => {
  let href
  if (entityType === 'legal_entity') href = `/companies/search/f/jurisdiction-${uri}-${id}/`
  else if (entityType === 'real_estate') href = `/real-estate/search/f/jurisdiction-${uri}-${id}/`
  return localePath(href)
}
const computeLink = (href, name) =>
  `<a class="location-link flex a-center" href="${href}" target="_blank">${name}</a>`
const getParent = (entityType, countryCode, flag, locationsWithFlags, localePath) => {
  const countriesWithStates = {
    us: 193, // USA
    ca: 32, // Canada
    ch: 176, // Switzerland
    ae: 191 // United Arab Emirates
  }
  const parentId = countriesWithStates[countryCode]

  if (parentId) {
    const parent = locationsWithFlags.find((a) => Number(a.id) === Number(parentId))
    if (parent) {
      const href = computeHref(entityType, parent.uri, parent.id, localePath)
      const link = computeLink(href, `${flag}${parent.name}`)
      return { ...parent, link, href }
    }
  }
  return null
}
const computeTextType = (name, parent) => {
  if (parent) return `${parent.name} - ${name}`
  return name
}
const computeHtmlType = ({ name, locationId, href, flag, parent, locationsWithFlags }) => {
  const thisLocationIsCountry = locationsWithFlags.find((a) => Number(a.id) === locationId)
  let result

  if (thisLocationIsCountry) result = computeLink(href, `${flag}${name}`)
  else result = computeLink(href, name)
  if (parent) result = [parent.link, result].join('<span class="mx-5">-</span>')

  return `<div class="flex a-center ws-nowrap t-dark lh-20">${result}</div>`
}
