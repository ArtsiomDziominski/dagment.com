import detailsUtil from '@/helpers/render/details/details-util'

export default (bankAccounts) => {
  const [dates] = ['dates'].map((type) => detailsUtil.getTypeNames(bankAccounts, type))

  return {
    name: 'Bank accounts',
    headers: [
      'Account',
      'Type',
      'Currency',
      'Bank',
      'Bank address',
      'SWIFT / BIC',
      ...dates,
      'Relevance'
    ],
    items: bankAccounts,
    counts: ['10', '50'],
    options: {
      dates
    }
  }
}
