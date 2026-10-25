import detailsUtil from '@/helpers/render/details/details-util'

export default (contributions) => {
  const { getTypeNames, getParticipantsRoles } = detailsUtil
  const [dates, amounts, transactionsData] = ['dates', 'amounts', 'transaction_data'].map((type) =>
    getTypeNames(contributions, type)
  )
  const campaigns = getCampaignsTypeNames(contributions)
  const roles = getParticipantsRoles(contributions)

  return {
    name: 'Contributions',
    headers: [
      ...dates,
      ...amounts,
      'Products / Services',
      ...campaigns,
      ...transactionsData,
      'Purpose',
      ...roles,
      'Status'
    ],
    items: contributions,
    counts: ['10', '50'],
    options: {
      dates,
      amounts,
      campaigns,
      transactionsData,
      roles
    }
  }
}

const getCampaignsTypeNames = (items = []) => {
  const campaigns = items.map((a) => a.campaigns || [])
  const campaignsData = campaigns.map((a) => a.campaign_data || []).flat()
  return campaignsData.map((a) => (a.type_name ? `Campaign ${a.type_name}` : ''))
}
