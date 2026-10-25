import detailsUtil from '@/helpers/render/details/details-util'
import util from '~/helpers/logic/util/util'

export default (contracts) => {
  const { getTypeNames, getParticipantsRoles } = detailsUtil
  const [dates, amounts, transactionsData] = ['dates', 'amounts', 'transaction_data'].map((type) =>
    getTypeNames(contracts, type)
  )

  const roles = getParticipantsRoles(contracts)

  return {
    name: 'Grants',
    headers: [...dates, ...amounts, 'Products / Services', ...transactionsData, 'Purpose', ...roles, 'Status'],
    items: contracts,
    counts: ['10', '50'],
    options: {
      dates,
      amounts,
      transactionsData,
      roles
    }
  }
}
