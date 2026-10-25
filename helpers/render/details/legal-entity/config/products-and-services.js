import detailsUtil from '@/helpers/render/details/details-util'

export default (products) => {
  const [dates, indicators, specifications] = ['dates', 'indicators', 'specifications'].map(
    (type) => detailsUtil.getTypeNames(products, type)
  )
  return {
    name: 'Products',
    headers: ['Name', 'Brand', 'Quantity', ...dates, ...indicators, ...specifications, 'Role'],
    items: products,
    counts: ['10', '50'],
    options: {
      dates,
      indicators,
      specifications
    }
  }
}
