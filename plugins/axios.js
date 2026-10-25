export default function ({ $axios, store }) {
  $axios.onRequest((config) => {
    const token = store.state.auth.token
    const supportToken = store.state.support.token

    if (supportToken && ['public/support_topics', 'public/kb_'].some((a) => config.url.includes(a)))
      config.headers.common.Authorization = `Bearer ${supportToken}`
    else if (token && config.url.includes('/users/api/v1'))
      config.headers.common.Authorization = `Bearer ${token}`

    const isUnokit = config.url.includes('api.kitnum.com')
    const isHelpimi = config.url.includes('api.helpimi.com')
    const arraysParam = config.params?.arrays

    if ((isUnokit || isHelpimi) && arraysParam) {
      config.params.arrays = arraysParam.replaceAll('|', ',')
    }

    return config
  })
}
