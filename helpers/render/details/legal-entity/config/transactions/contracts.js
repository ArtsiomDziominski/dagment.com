import detailsUtil from '@/helpers/render/details/details-util'

export default (contracts) => {
  const { getTypeNames, getParticipantsRoles } = detailsUtil
  const [dates, amounts, participants, transactionsData] = ['dates', 'amounts', 'participants', 'transaction_data'].map((type) =>
    getTypeNames(contracts, type)
  )

  const roles = getParticipantsRoles(contracts)

  return {
    name: 'Contracts',
    headers: [...dates, ...participants, 'Products / Services', ...transactionsData, ...roles, 'Status'],
    items: contracts,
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
