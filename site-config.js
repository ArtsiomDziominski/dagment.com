export default {
  URL: process.env.NODE_ENV === 'development' ? 'http://localhost:3000' : 'https://dagment-new.com',
  DOMAIN: 'dagment-new.com',
  API_DOMAIN_PATH: 'dagment.com',
  SITE_TITLE: 'Dagment.com',
  SITE_URL: 'https://dagment-new.com',
  API_URL: 'https://api.dagment.com',
  USER_API_URL: 'https://api.dagment.com',
  SITE_ID: '1',
  HELPIMI_SITE_ID: 3,
  SITE_NAME: (isUppercase) => (isUppercase ? 'Dagment' : 'dagment'),
  PADDLE_VENDOR_ID: 52752,
  GTM_ID: 'G-XD60LK3KVR',
  locales: ['en-us']
}
