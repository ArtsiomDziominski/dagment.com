// import $util from '@/helpers/logic/util/util'
export default {
  createCompanyAddress(profile, store) {
    const typesPriorityOrder = [
      'registered_current',
      'records_current',
      'postal_current',
      'physical_current',
      'other_current',
      'principal_activity_current',
      'headquarter_current',
      'tax_current'
    ]
    let address
    typesPriorityOrder.forEach((addressType) => {
      if (address) return
      const found = profile.addresses.find((e) => e.type === addressType)
      if (found) address = found
    })

    return this.renderLocation(address, store)
  },
  renderLocation(item, store, key = 'address_components') {
    if (item.matching_location_id) {
      const location = store.Locations.find(
        (e) => Number(e.id) === Number(item.matching_location_id)
      )
      if (location.icon) return this.renderCountry(location)
      return location.name
    }

    return this.joinAddressComponents(item, key).join(', ')
  },
  renderCountry({ name, countryCode }, additional = '') {
    let output = name

    if (countryCode) {
      output =
        `
        <svg class="svg-flag">
          <use xlink:href="/flags.svg#f-${countryCode.toLowerCase()}" />
        </svg>
      ` + output
    }
    if (additional) {
      output += additional
    }

    return `<div class="flex a-center ws-nowrap t-dark">${output}</div>`
  },
  joinAddressComponents(address, addressComponentsKey = 'address_components') {
    const hasStateName = address[addressComponentsKey].find((e) => e.type === 'state_name')
    const hasCountryName = address[addressComponentsKey].find((e) => e.type === 'country_name')
    let types

    if (address[addressComponentsKey].find((e) => e.type === 'complete_address')) {
      types = ['complete_address']
    } else if (address[addressComponentsKey].find((e) => e.type === 'address_line_1')) {
      types = [
        'address_line_1',
        'address_line_2',
        'address_line_3',
        'address_line_4',
        'county_name',
        hasStateName ? 'state_name' : 'state_code',
        'post_code'
      ]
    } else {
      types = [
        'room_number',
        'house_number',
        'building_number',
        'street_name',
        'street_type',
        'locality_name',
        'county_name',
        hasStateName ? 'state_name' : 'state_code',
        hasCountryName ? 'country_name' : 'country_code',
        'post_code'
      ]
    }

    return types
      .map((type) => address[addressComponentsKey].find((f) => f.type === type))
      .filter((e) => e)
      .map((e) => e.name)
  }
}
