import components from '~/config/filters/advanced/components/components'
import locations from '~/config/filters/advanced/components/locations'
import address_types from '~/config/filters/advanced/components/address_types'
import data from '~/config/filters/advanced/components/data'

export default function group_places_of_business(params = { id: '' }) {
  const { id } = params
  const idPlacesOfBusiness = id ? `${id}_` : ''

  return {
    id,
    title: 'Places of Business',
    icon: '',
    tooltip: 'Filter places of business',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: [],
    children: [
      {
        id: 'addresses',
        title: 'Addresses',
        icon: '',
        tooltip: 'Filter addresses',
        badge: {},
        access: {
          disabledForUserStatus: [],
          description: '',
          isShow: true
        },
        modifiers: [],
        children: [
          components({ id: `${idPlacesOfBusiness}place_of_business_address` }),
          locations({ id: `${idPlacesOfBusiness}place_of_business_address` }),
          address_types({ id: `${idPlacesOfBusiness}place_of_business` })
        ]
      },
      data({ id: `${idPlacesOfBusiness}place_of_business` })
    ]
  }
}
