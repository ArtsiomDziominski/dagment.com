export default (columns) => {
  const output = {
    Addresses: {},
    Contacts: {},
    Positions: {}
  }
  const list = ['Addresses', 'Contacts', 'Positions']
  for (const name of list) {
    if (name === 'Addresses') {
      const types = columns['Address types']
      const components = columns['Address components']

      for (const addressType of types) {
        const typesComponents = {}
        for (const addressComponent of components) {
          typesComponents[
            addressComponent.name
          ] = `legal_entities.members.addresses.type=${addressType.type}&legal_entities.members.addresses.address_components.type=${addressComponent.type}`
        }
        output.Addresses[addressType.name] = typesComponents
      }
    } else if (name === 'Contacts') {
      for (const item of columns[name]) {
        output[name][item.name] = `legal_entities.members.contacts.type=${item.type}`
      }
    } else if (name === 'Positions') {
      for (const item of columns[name]) {
        output[name][item.name] = `legal_entities.members.positions.position_id=${item.id}`
      }
    }
  }

  return output
}
