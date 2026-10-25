import detailsUtil from '@/helpers/render/details/details-util'

export default ({ profile, items, headers, options }) => {
  const { addressComponentsTypeNames, objectDataTypes } = options
  return items.map((a) => {
    const item = a.real_estate
    const result = []

    for (const header of headers) {
      if (header === 'Jurisdiction') {
        const location = profile.locations.find(
          ({ id }) => Number(id) === Number(item.registry_location_id)
        )
        const href = `/real-estate/search/f/jurisdiction-${item.registry_location_uri}-${item.registry_location_id}/`
        if (location) {
          result.push(
            `<a class="blue-link flex a-center ws-nowrap" href="${href}" target="_blank">${location.flag}${item.registry_location_name}</a>`
          )
        } else result.push(item.registry_location_name)
      } else if (header === 'Category') result.push(item.categories?.[0]?.category_name || '')
      else if (header === 'Type') result.push(item.types?.[0]?.type_name || '')
      else if (header === 'Registration number') result.push(item.original_identification_number)
      else if (header === 'Use') result.push(item.property_use?.[0]?.property_use_name || '')
      else if (objectDataTypes.includes(header)) {
        const objects = item.objects || []
        const objectDates = objects.map((a) => a?.object_dates || []).flat()
        result.push(detailsUtil.objectDataTypes(objectDates, header))
      } else if (addressComponentsTypeNames.includes(header)) {
        const { addresses } = item
        const addressComponents = (addresses?.map((b) => b.address_components || []) || []).flat()
        const found = addressComponents.find((b) => b.type_name === header)
        if (found) result.push(found.name)
        else result.push('')
      } else result.push('')
    }

    return { fields: result, dropdown: [] }
  })
}
