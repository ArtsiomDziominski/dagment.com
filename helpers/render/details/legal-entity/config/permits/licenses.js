import util from '@/helpers/logic/util/util'
import detailsUtil from '@/helpers/render/details/details-util'

export default (licenses) => {
  const identifiersTypeNames = util.unique(licenses.map((a) => a.identifier_type_name))
  const [dates, permitsData, indicators] = ['dates', 'permit_data', 'indicators'].map((type) =>
    detailsUtil.getTypeNames(licenses, type)
  )

  return {
    name: 'Licenses',
    headers: [
      'Authority',
      'Authority location',
      ...identifiersTypeNames,
      ...dates,
      'Purpose',
      ...permitsData,
      ...indicators,
      'Role',
      'Status'
    ],
    items: licenses,
    counts: ['10', '50'],
    options: {
      identifiersTypeNames,
      dates,
      permitsData,
      indicators
    }
  }
}
