export default (columns) => {
  const list = [
    'Addresses',
    'Dates',
    'Employees',
    'Features',
    'Industries',
    'Jurisdictions',
    'Names',
    'Sizes',
    'Specifications',
    'Statuses',
    'Types'
  ]

  const output = Object.fromEntries(
    list.map((name) => {
      const result = {}
      if (name === 'Addresses') {
        const types = columns['Address types']
        const components = columns['Address components']

        for (const addressType of types) {
          const typesComponents = {}
          for (const addressComponent of components) {
            typesComponents[
              addressComponent.name
            ] = `legal_entities.addresses.type=${addressType.type}&legal_entities.addresses.address_components.type=${addressComponent.type}`
          }
          result[addressType.name] = typesComponents
        }
      } else if (name === 'Dates') {
        // TODO: Hardcode while no data for this section from filters
        result.Registration = 'legal_entities.dates.type=legal_entity_registration_actual'
        for (const item of columns[name]) {
          result[item.name] = `legal_entities.dates.type=${item.type}`
        }
      } else if (name === 'Features') {
        for (const item of columns[name]) {
          result[item.name] = `legal_entities.indicators.type=${item.type}`
        }
      } else if (name === 'Industries') {
        // TODO: Hardcode while no data for this section from filters
        result.Primary = 'legal_entities.primaryIndustry.industry_name'
        // result.Primary =
        // 'legal_entities.industries.industry_indicators.type=is_primary&legal_entities.industries.industry_indicators.value=true'
        for (const item of columns[name]) {
          result[
            item.name
          ] = `legal_entities.industries.industry_indicators.type=${item.type}&legal_entities.industries.industry_indicators.value=true`
        }
      } else if (name === 'Names') {
        // TODO: Hardcode while no data for this section from filters
        result['Legal name'] = 'legal_entities.name'
        // result['Trade name'] = 'legal_entities.names.type=legal_entity_trade_name'
        for (const item of columns[name]) {
          result[item.name] = `legal_entities.names.type=${item.type}`
        }
      } else if (name === 'Specifications') {
        for (const item of columns[name]) {
          result[item.name] = `legal_entities.specifications.type=${item.type}`
        }
      } else {
        // Employees, Jurisdictions, Size, Status, Type
        const config = {
          Employees: {
            Employees: 'legal_entities.employees_number.employees_number_name'
          },
          Jurisdictions: {
            Jurisdiction: 'legal_entities.registry_location_name'
          },
          Sizes: {
            Size: 'legal_entities.types_by_size.type_by_size_name'
          },
          Statuses: {
            Status: 'legal_entities.statuses.status_name'
          },
          Types: {
            Type: 'legal_entities.type_name'
          }
        }
        return [name, config[name]]
      }

      return [name, result]
    })
  )

  return output
}
