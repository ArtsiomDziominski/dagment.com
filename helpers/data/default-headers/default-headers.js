import otherDefaultHeaders from './other-default-headers'
import companiesDefaultHeaders from './companies-default-headers'
import contactsDefaultHeaders from './contacts-default-headers'
import memberDefaultHeaders from './member-default-headers'
import realEstateDefaultHeaders from './real-estate-default-headers'

export default {
  ...otherDefaultHeaders,
  ...companiesDefaultHeaders,
  ...contactsDefaultHeaders,
  ...memberDefaultHeaders,
  ...realEstateDefaultHeaders,
  '/dashboard/orders/': {
    '#': 'number',
    'Created on': 'created_at',
    Amount: 'amount',
    Status: 'status',
    Details: 'order_data'
  },
  '/dashboard/subscriptions/': {
    'Current plan': 'plan',
    'Started on': 'started_at',
    'Credits left': 'credits',
    'Expires on': 'expired_at',
    'Next payment on': ''
  },
  '/dashboard/settings/contacts/': {
    Contact: 'contact',
    Type: 'type'
  },
  '/dashboard/support/': {
    '#': 'number',
    Name: 'name',
    Status: 'status',
    'Last update': 'created_at'
  },
  '/dashboard/history/purchases/profiles/companies/': {
    Company: 'company',
    Jurisdiction: 'jurisdiction',
    'Purchased on': 'purchased ',
    '': ''
  },
  '/dashboard/history/views/companies/': {
    'Viewed on': 'created_at',
    'Legal name': 'legal',
    Jurisdiction: 'jurisdiction',
    '': ''
  },
  '/dashboard/history/search/companies/': {
    'Searched on': 'created_at',
    Query: 'query',
    Results: 'results'
  }
}
