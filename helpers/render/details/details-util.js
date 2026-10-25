import util from '@/helpers/logic/util/util'

export default {
  getAddressComponentsTypeNames(items = []) {
    const addresses = items.map((a) => a.addresses || []).flat()
    const addressComponents = addresses.map((a) => a.address_components || []).flat()
    const types = util.unique(addressComponents.map((a) => a.type_name).filter((a) => a))
    return types
  },
  getTypeNames(items = [], type) {
    return util.unique(items.map((item) => item[type]?.map((a) => a?.type_name || a?.type) || []).flat())
  },
  getValue(array = [], header) {
    return array.find((b) => b.type_name === header)?.value || ''
  },
  getDateValue(dates = [], typeName) {
    const dateType = dates.find((b) => b.type_name === typeName)
    if (dateType?.as_of_date) return dateType.as_of_date.split(' ')[0]
    if (dateType) return dateType.date_full || dateType.date_year
    return ''
  },
  getAddressValue(addresses = [], header) {
    const addressComponents = (addresses?.map((b) => b.address_components || []) || []).flat()
    const found = addressComponents.find((b) => b.type_name === header)
    if (found) return found.name
    else return ''
  },
  getIcon(value) {
    if (value) return '<div class="material-symbols-rounded c-green">check</div>'
    return '<div class="material-symbols-rounded c-gray-1">close</div>'
  },
  getParticipantsRoles(items = []) {
    const roles = items
      .filter((a) => a.participants)
      .map((a) => a.participants.map((b) => b.participant_roles?.map((c) => util.convKeyToName(c.role)) || []).flat())
      .flat()

    return util.unique(roles)
  },
  getParticipantName(participants = [], roleName) {
    const found = participants.find((a) => a.participant_roles?.find((b) => b.role === roleName))
    if (found) return found.participant_names?.[0]?.name || found?.name?.replaceAll('- ', '')
    return ''
  }
}
