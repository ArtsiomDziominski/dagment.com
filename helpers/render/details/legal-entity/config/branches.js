import detailsUtil from '@/helpers/render/details/details-util'

export default (branches) => {
  const addressComponentsTypeNames = detailsUtil.getAddressComponentsTypeNames(branches)
  const [dates] = ['dates'].map((type) => detailsUtil.getTypeNames(branches, type))
  return {
    name: 'Branches',
    headers: [
      '#',
      'Name',
      ...addressComponentsTypeNames,
      'Employees',
      'Industry',
      ...dates,
      'Role'
    ],
    items: branches,
    counts: ['10', '50'],
    options: {
      addressComponentsTypeNames,
      dates
    }
  }
}
