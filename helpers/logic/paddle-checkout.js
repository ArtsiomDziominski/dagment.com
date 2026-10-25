export default (ctx) => {
  return async ({ orderType, entityType, paddleID, pay_link, objectID, callback = () => {} }) => {
    const { $api, $siteConfig } = ctx
    const Paddle = window.Paddle
    // const orders = await $api('getOrders')
    //   .then((res) => res.data)
    //   .catch(() => {})
    // let order

    // if (orders) {
    //   order = orders.find(
    //     (e) =>
    //       e.status === 'pending' &&
    //       e.order_data[0].type === orderType &&
    //       (entityType ? e.order_data[0].subtype === entityType : true) &&
    //       String(e.order_data[0].object_id) === String(objectID)
    //   )
    // }

    // if (!order) {
    //   order = await $api('postOrders', {
    //     data: [
    //       {
    //         type: orderType,
    //         subtype: entityType || '',
    //         object_id: objectID
    //       }
    //     ]
    //   })
    //     .then((res) => res.data)
    //     .catch(() => {})
    // }

    if (!Paddle) {
      return
    }

    Paddle.Setup({ vendor: $siteConfig.PADDLE_VENDOR_ID })
    Paddle.Checkout.open({
      product: paddleID,
      allowQuantity: false,
      // passthrough: order.id,
      override: pay_link,
      successCallback: callback
    })
  }
}
