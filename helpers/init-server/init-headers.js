import allDetaultHeaders from '@/helpers/data/default-headers/default-headers'
import accountingHeaders from '@/helpers/data/table-headers/accounting'
import facilitiesHeaders from '@/helpers/data/table-headers/facility'
import transactionsHeaders from '@/helpers/data/table-headers/transaction'
import permitsHeaders from '@/helpers/data/table-headers/permit'
import violationsHeaders from '@/helpers/data/table-headers/violation'
import inspectionsHeaders from '@/helpers/data/table-headers/inspection'
import mergersAndAcquisitionsHeaders from '@/helpers/data/table-headers/mergers-and-acquisitions'
import legalEntitiesHeaders from '@/helpers/data/table-headers/legal-entity'
import memberHeaders from '@/helpers/data/table-headers/member'
import realEstate from '@/helpers/data/table-headers/real-estate'
// TODO: Fix for contacts pages
export default ({ commit, $cookie }) => {
  const pageNames = [
    '/financial-statements/search/',
    '/facilities/search/',
    '/transactions/search/',
    '/permits/search/',
    '/violations/search/',
    '/inspections/search/',
    '/mergers-and-acquisitions/search/',
    '/companies/search/',
    '/companies/lists/',
    '/companies/lists/{list_number}/',
    '/companies/monitoring/updates/',
    '/companies/monitoring/updates/reports/',
    '/companies/monitoring/new/reports/',
    '/companies/monitoring/new/',
    '/companies/history/search/',
    '/contacts/search/',
    '/contacts/search/f/industry-{industry_uri}-{industry_id}/',
    '/contacts/search/f/address-{location_uri}-{location_id}/',
    '/contacts/search/f/type-{contact_type_uri}/',
    '/contacts/search/f/type-{contact_type_uri}-industry-{industry_uri}-{industry_id}/',
    '/contacts/search/f/type-{contact_type_uri}-industry-{industry_uri}-{industry_id}-address-{location_uri}-{location_id}/',
    '/contacts/search/f/type-{contact_type_uri}-address-{location_uri}-{location_id}/',
    '/connections/search/',
    '/real-estate/search/',
    '/dashboard/orders/',
    '/dashboard/subscriptions/',
    '/dashboard/settings/contacts/',
    '/dashboard/support/',
    '/dashboard/history/purchases/profiles/companies/',
    '/dashboard/history/views/companies/',
    '/dashboard/history/search/companies/'
  ]
  for (const name of pageNames) {
    // const headersFromCookie = $cookie[`table-settings:${name}`]
    // const output = Object.entries(
    //   headersFromCookie || computeDefaultHeaders(detaultHeaders[name])
    // ).map(([name, id]) => ({ id, name }))
    const defaultHeaders = allDetaultHeaders[name]
    let entityHeaders

    // prettier-ignore
    if (name.includes('accounting')) entityHeaders = accountingHeaders
    else if (name.includes('/facilities/')) entityHeaders = facilitiesHeaders
    else if (name.includes('/transactions/')) entityHeaders = transactionsHeaders
    else if (name.includes('/permits/')) entityHeaders = permitsHeaders
    else if (name.includes('/violations/')) entityHeaders = violationsHeaders
    else if (name.includes('/inspections/')) entityHeaders = inspectionsHeaders
    else if (name.includes('/mergers-and-acquisitions/')) entityHeaders = mergersAndAcquisitionsHeaders
    else if (name.includes('/connections/')) entityHeaders = memberHeaders
    else if (name.includes('/real-estate/')) entityHeaders = realEstate
    else entityHeaders = legalEntitiesHeaders

    const headers = computeDefaultHeaders(defaultHeaders, entityHeaders)

    if (
      ['/companies/search/', '/contacts/search/'].includes(name) ||
      name.includes('/contacts/search/f/')
    ) {
      const headersNames = Object.keys(legalEntitiesHeaders)
      commit('setHeaders', {
        headers: headers
          .filter((a) => headersNames.includes(a.name))
          .map((a) => ({ name: a.name, id: legalEntitiesHeaders[a.name] })),
        pageName: name
      })
    } else {
      commit('setHeaders', {
        headers,
        pageName: name
      })
    }
  }
  setTableSettingsStyle({ commit, $cookie })
}

const computeDefaultHeaders = (defaultHeaders, entityHeaders) => {
  return Array.isArray(defaultHeaders)
    ? defaultHeaders.map((name) => ({ name, id: entityHeaders[name] }))
    : Object.entries(defaultHeaders).map(([name, id]) => ({ id, name }))
}

const setTableSettingsStyle = ({ commit, $cookie }) => {
  const pageNames = [
    '/companies/search/',
    '/companies/lists/',
    '/companies/monitoring/updates/',
    '/connections/search/',
    '/real-estate/search/'
  ]
  const defaultStyle = 'style-2'
  for (const name of pageNames) {
    const style = $cookie[`table-settings-style:${name}`] || defaultStyle
    commit('setTableStyle', { style, pageName: name })
  }
}
