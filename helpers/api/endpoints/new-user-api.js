export default {
  BASE_URL: '__user_api_url__/users/api/v1',
  endpoints: {
    getPayments: '/__domain__/payments/users/:user_id',
    getProducts: '/__domain__/products',
    getBalance: '/__domain__/balances/users/:user_id',
    getPurchases: '/__domain__/purchases/users/:user_id',
    getSubscriptions: '/__domain__/subscriptions/users/:user_id',
    postCancelSubscription: '/__domain__/subscriptions/cancel',
    postPayment: '/__domain__/payments/users/:user_id',
    postPurchases: '/__domain__/purchases/users/:user_id'
  }
}
