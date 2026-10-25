import companyUtil from '@/helpers/logic/util/company'

export default {
  Type: 'legal_entities.type_name',
  Status: 'legal_entities.status_name',
  Employees: 'legal_entities.employees_number.employees_number_name',
  Size: 'legal_entities.types_by_size.type_by_size_name',
  'Company number': 'legal_entities.original_identification_number',
  Date: {
    path: 'created_at',
    attrs: {
      classes: 'ws-nowrap'
    }
  },
  Jurisdiction: {
    path: 'legal_entities.registry_location_name',
    attrs: {
      classes: 'ws-nowrap'
    }
  },
  Name: {
    path: 'legal_entities.name',
    type: 'link',
    href: ({ item }) => companyUtil.getProfileHref(item),
    attrs: {
      style: 'min-width: 250px',
      classes: 'fw-700'
    }
  },
  Industry: ({ item, $store }) => {
    const legalEntityIndustries = item.legal_entities.industries
    const industries = $store.Industries

    if (legalEntityIndustries && industries.length) {
      const matchedIndustries = legalEntityIndustries
        .map((a) => industries.find((b) => Number(b.id) === Number(a.industry_id)))
        .filter((a) => a)
      return matchedIndustries.map((a) => a.name).join(', ')
    }
    return ''
  },
  'Registration date': {
    type: 'findDate',
    path: 'legal_entities.dates',
    config: {
      valueKeys: ['date_full'],
      match: [
        {
          key: 'type',
          value: 'legal_entity_registration_actual'
        },
        {
          key: 'is_current',
          value: 1
        }
      ]
    }
  },
  'Dissolution date': {
    type: 'findDate',
    path: 'legal_entities.dates',
    config: {
      valueKeys: ['date_full'],
      match: [
        {
          key: 'type',
          value: 'legal_entity_expiration_actual'
        }
      ]
    }
  }
}
