export default ({ $axios, uid, $route, $siteConfig }) => {
  const query = $route.query

  const result = {
    uid,
    user_agent: '',
    site_id: $siteConfig.SITE_ID,
    user_id: query.utm_mpartners || 1000,
    utm_term: query.utm_term || '',
    utm_source: query.utm_source || '',
    utm_medium: query.utm_medium || '',
    utm_content: query.utm_content || '',
    utm_campaign: query.utm_campaign || ''
  }

  if (query.product_id) {
    result.product_id = query.product_id
  }
  if (query.tool_id) {
    result.tool_id = query.tool_id
  }
  if (query.tool_type) {
    result.tool_type = query.tool_type
  }

  $axios
    .post('https://api.million.partners/users/api/v1/stats_visitors', {
      data: result
    })
    .catch(() => {})
}
