import common from './common'
import dashboard from './dashboard'
import tracking from './tracking'
import watchlists from './watchlists'
import support from './support'
import helpimi from './helpimi'
import uno from './uno'
import newApi from './new-user-api'
import filters from './filters'

import $siteConfig from '@/site-config'

const computeEndpoint = (endpoint) => {
  let result = endpoint
  // prettier-ignore
  if (endpoint.includes('__domain__')) result = result.replace(/__domain__/g, $siteConfig.API_DOMAIN_PATH)
  if (endpoint.includes('__api_url__')) result = result.replace(/__api_url__/g, $siteConfig.API_URL)
  else if (endpoint.includes('__user_api_url__'))
    result = result.replace(/__user_api_url__/g, $siteConfig.USER_API_URL)
  return result
}

export default [common, dashboard, tracking, watchlists, support, helpimi, uno, newApi, filters]
  .map((obj) =>
    Object.keys(obj.endpoints).map((key) => ({
      [key]: computeEndpoint(`${obj.BASE_URL}${obj.endpoints[key]}`)
    }))
  )
  .flat()
  .reduce((result, curr) => {
    for (const key in curr) {
      if (Object.prototype.hasOwnProperty.call(curr, key)) {
        result[key] = curr[key]
      }
    }
    return result
  }, {})
