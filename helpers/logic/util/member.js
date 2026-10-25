import util from '@/helpers/logic/util/util'

const findNameByType = (type, names) => {
  return names.find((a) => a.type === type)?.name || ''
}

export default {
  getName({ type, names, participant_names }) {
    const memberNames = names || participant_names
    const funcs = {
      legal_entity: () => {
        const types = [
          'legal_entity_legal_name_full',
          'legal_entity_legal_name_mixed',
          'legal_entity_legal_name_short',
          'legal_entity_legal_name_clean',
          'legal_entity_trade_name'
        ]
        let value = ''
        for (const type of types) {
          if (!value) value = findNameByType(type, memberNames)
        }
        return value
      },
      individual: () => {
        const value = findNameByType('individual_full_name_current', memberNames)
        if (value) return value

        const types = [
          'individual_first_name_current',
          'individual_middle_name_current',
          'individual_patronymic_current',
          'individual_last_name_current',
          'individual_name_postfix_current'
        ]
        return types
          .map((type) => findNameByType(type, memberNames))
          .filter((a) => a)
          .join(' ')
      },
      authority: () => {
        const types = [
          'authority_level_1_current',
          'authority_level_2_current',
          'authority_level_3_current',
          'authority_level_4_current'
        ]
        return types
          .map((type) => findNameByType(type, names))
          .filter((a) => a)
          .join(' ')
      },
      mixed: () => findNameByType('mixed_name_current', memberNames)
    }
    const func = funcs[type]

    if (func) return func()
    return ''
  },
  getProfileHref(item) {
    return `/members/details/${util.convToUrl(this.getName(item))}/${
      item.members.id
    }/`.toLowerCase()
  }
  // getBirthDay({ members_people }) {
  //   const array = []
  //   if (members_people?.length) {
  //     const { birthday_date_full, birthday_year, birthday_month, birthday_day } = members_people[0]
  //     if (birthday_date_full) return birthday_date_full
  //     if (birthday_year) array.push(birthday_year)
  //     if (birthday_month) array.push(birthday_month < 10 ? '0' + birthday_month : birthday_month)
  //     if (birthday_day) array.push(birthday_day < 10 ? '0' + birthday_day : birthday_day)
  //   }
  //   if (array.length) return array.join('-')
  //   else return ''
  // }
}
