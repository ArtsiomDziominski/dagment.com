import detailsUtil from '@/helpers/render/details/details-util'
import util from '~/helpers/logic/util/util'

export default (insurance) => {
  const { getTypeNames, getParticipantsRoles } = detailsUtil
  const [dates, amounts, participants, transactionsData] = ['dates', 'amounts', 'participants', 'transaction_data'].map((type) =>
    getTypeNames(insurance, type)
  )

  const roles = getParticipantsRoles(insurance)

  return {
    name: 'Insurance',
    headers: [...dates, ...participants, 'Products / Services', 'Policy Number', ...transactionsData, ...roles, 'Status'],
    items: insurance,
    counts: ['10', '50'],
    options: {
      dates,
      amounts,
      participants,
      transactionsData,
      roles
    }
  }
}
