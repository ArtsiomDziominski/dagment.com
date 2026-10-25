import handleResponse from './handle-response'
import computeResponse from './compute-response'
import endpoints from '@/helpers/api/endpoints/index'

export default (ctx) => {
  const { store, $axios } = ctx
  const methods = ['delete', 'get', 'post', 'put', 'patch']

  return (endpoint, payload = {}) => {
    const method = methods.find((e) => endpoint.includes(e))
    let uri = endpoints[endpoint]

    if (uri.includes(':user_id')) {
      const userId = store.state.auth.user?.user_id
      if (userId) uri = uri.replace(':user_id', userId)
      // eslint-disable-next-line prefer-promise-reject-errors
      // else return Promise.reject('no user')
      else return Promise.resolve({ data: [] })
    }

    uri = payload.id ? uri.replace(':id', payload.id) : uri

    // const source = $axios.CancelToken.source()
    const options = {
      data: payload.data,
      params: payload.params
      // cancelToken: source.token
    }

    // const timeout = setTimeout(() => {
    //   source.cancel('Request canceled by timeout')
    // }, 30000)

    return $axios[`$${method}`](uri, options)
      .then(async ({ data, message }) => {
        const result = {}
        if (method === 'get') {
          const handledData = await handleResponse({ data, params: options.params, endpoint }, ctx)
          const output = computeResponse(
            { data: handledData, params: options.params, endpoint },
            ctx
          )
          result.data = output
          return result
        }
        // clearTimeout(timeout)
        result.data = data
        if (message) result.message = message

        return result
      })
      .catch((err) => {
        // clearTimeout(timeout)
        console.log('err ', endpoint, err)
      })
  }
}
