import renderUtil from '@/helpers/logic/util/render'
import countryCodes from '@/helpers/logic/util/render-location/country-codes'
import getCountryFlag from '@/helpers/logic/util/render-location/get-country-flag'

const computeLegalEntityAdvancedStatus = (profile) => {
  const entities = [
    'contacts',
    'documents',
    'events',
    'identifiers',
    'mergers_and_acquisitions',
    'permits',
    'real_estate',
    'accounting',
    'taxes',
    'members',
    'products_and_services',
    'inspections_and_violations',
    'transactions',
    'shares'
  ]
  const sub = ['industries', 'types_by_size', 'employees_number']
  let result = false

  if (entities.some((a) => profile[a]?.length >= 10)) result = true
  if (!result) result = sub.some((a) => profile[a]?.length >= 10)

  return result
}

const defaultCompute = (data) => {
  const output = data.map((a) => {
    const { legal_entities } = a

    const legalEntities = legal_entities.map((b) => {
      const result = { ...b }
      const { statuses } = b
      if (statuses) {
        let status = statuses.find((c) => c.status_id === 1)
        if (!status) status = statuses.find((c) => c.status_name)
        result.status_html = renderUtil.computeStatus(status)
        result.status_text = status.status_name
      }
      return result
    })

    return { ...a, legal_entities: legalEntities }
  })
  return output
}

export default ({ data, params, endpoint }, ctx) => {
  const { $util, $renderLocation, i18n } = ctx
  const { locale } = i18n
  const endpoints = {
    getLocations: (data) =>
      data.map((a) => {
        let flag
        if (a.parent_locations?.length) {
          const [parent] = a.parent_locations
          const countryCode = countryCodes[parent.id]
          if (countryCode) flag = getCountryFlag(countryCode)
        } else if (countryCodes[a.id]) {
          flag = getCountryFlag(countryCodes[a.id])
        }
        return { ...a, ...a.translations.find((b) => b.language_id === 41), flag }
      }),
    getIndustries: (data) =>
      data.map((a) => ({ ...a, ...a.translations.find((b) => b.language_id === 41) })),
    getAccounting: (data) => defaultCompute(data),
    getFacilities: (data) => defaultCompute(data),
    getTransactions: (data) => defaultCompute(data),
    getPermits: (data) => defaultCompute(data),
    getInspectionsViolations: (data) => defaultCompute(data),
    getMergersAndAcquisitions: (data) => defaultCompute(data),
    getDateTypes: (data) => {
      // Transform date types data to include "of" format with proper styling
      return data.map((item) => {
        const { id, type, name, type_name, matching_records, total_records } = item
        
        // Формируем название с HTML разметкой для стилизации
        let displayName = type_name || name || type || id
        let recordsHtml = ''
        
        if (matching_records !== undefined && total_records !== undefined) {
          recordsHtml = `<span class="fz-10 ml-15 selected-item-invisible">${matching_records} of ${total_records}</span>`
        }
        
        return {
          id: type || id,
          type: type || id,
          name: `<div class="flex j-between w-100 ws-nowrap">${displayName}${recordsHtml}</div>`,
          type_name: type_name || name,
          matching_records: matching_records || 0,
          total_records: total_records || 0
        }
      })
    },

    getLegalEntities: (data) => {
      const result = data.map((a) => {
        const result = { ...a }
        const {
          legal_entities,
          contacts,
          documents,
          events,
          identifiers,
          mergers_and_acquisitions,
          permits,
          real_estate,
          accounting,
          taxes,
          products_and_services,
          inspections_and_violations,
          transactions
        } = a
        const {
          employees_number,
          registry_location_id,
          registry_location_name,
          registry_location_uri,
          shares,
          industries,
          statuses,
          types_by_size,
          kind_id,
          kind_uri,
          kind_name
        } = legal_entities

        result.flag = getCountryFlag(countryCodes[Number(registry_location_id)])

        result.jurisdiction_html = $renderLocation(
          registry_location_id,
          registry_location_name,
          registry_location_uri
        )
        result.jurisdiction_text = $renderLocation(
          registry_location_id,
          registry_location_name,
          registry_location_uri,
          'text'
        )

        legal_entities.uri = legal_entities.uri.replace('/', '-')
        legal_entities.profile_link_html = `<a href="/${locale}/companies/details/${legal_entities.uri}/" target="_blank">${legal_entities.name}</a>`
        result.legal_entities = legal_entities

        const size = legal_entities.types_by_size?.find((a) => a.type_by_size_name)
        if (size) {
          const uri = $util.convNameToUri(size.type_by_size_name)
          legal_entities.sizeHref = `/${locale}/companies/search/f/size-${uri}/`
        }

        if (shares)
          // Format for Capital columns
          result.legal_entities.shares = shares.map((a) => ({
            ...a,
            capital: `${a.total_price} ${a.currency_name}`
          }))

        if (employees_number)
          result.legal_entities.employees_number = employees_number.map((a) => {
            const html = `<a class="blue-link" href="/companies/search/f/employees-${a.employees_number_uri}/" target="_blank">${a.employees_number_uri}</a>`

            return { ...a, html }
          })

        if (kind_id && kind_uri && kind_name) {
          const href = `/companies/search/f/kind-${kind_uri}-${kind_id}/`
          const html = `<a class="blue-link" href="${href}" target="_blank">${kind_name}</a>`
          result.legal_entities.kind_html = html
        }

        if (industries) {
          result.legal_entities.industries = industries.map((a) => {
            const type = a.industry_indicators?.[0].type
            const href = `/${locale}/companies/search/f/industry-${$util.convNameToUri(
              a.industry_uri
            )}-${a.industry_id}/`
            return {
              ...a,
              type,
              html: `<a class="blue-link" href="${href}" target="_blank">${
                a.industry_name || ''
              }</a>`,
              href
            }
          })
          const primaryIndustry = result.legal_entities.industries.find(
            (a) => a.industry_indicators?.[0].type === 'is_primary'
          )
          if (primaryIndustry) result.legal_entities.primaryIndustry = primaryIndustry
          else result.legal_entities.primaryIndustry = result.legal_entities.industries[0]
        }

        if (types_by_size) {
          result.legal_entities.types_by_size = types_by_size.map((a) => ({
            ...a,
            html: `<a class="blue-link" href="/${locale}/companies/search/f/size-${$util.convNameToUri(
              a.type_by_size_name
            )}/" target="_blank">${a.type_by_size_name || ''}</a>`
          }))
        }

        if (statuses) {
          let status = statuses.find((a) => a.status_id === 1)
          if (!status) status = statuses.find((a) => a.status_name)
          result.legal_entities.status_html = renderUtil.computeStatus(status)
          result.legal_entities.status_text = status.status_name
        }

        if (contacts) {
          result.contacts = contacts.map((a) => ({
            ...a,
            type: $util.capitalize(a.type)
          }))
        }

        if (permits) {
          result.permits = permits.map((a) => {
            const dates =
              a.dates?.map((b) => ({
                ...b,
                type_name: $util.capitalize(b.type.replaceAll('_', ' '))
              })) || []

            return { ...a, dates }
          })
        }
        if (events) {
          result.events = events.map((a) => {
            const dates =
              a.dates?.map((b) => ({
                ...b,
                date_full: b?.date_full.split(' ')[0] || '',
                type_name: $util.capitalize(b.type.replaceAll('_', ' '))
              })) || []

            return { ...a, dates }
          })
        }

        if (documents)
          result.documents = documents.map((a) => {
            const document_data = a.document_data?.map((b) => ({
              ...b,
              type_name: $util.capitalize(b.type.replaceAll('_', ' '))
            }))
            const dates =
              a.dates?.map((b) => ({
                ...b,
                date_full: (b.date_full && b.date_full.split(' ')[0]) || '',
                type_name: $util.capitalize(b.type.replaceAll('_', ' '))
              })) || []

            return { ...a, document_data, dates }
          })

        if (identifiers) {
          result.identifiers = identifiers.map((a) => {
            const addresses =
              a.addresses?.map((b) => {
                const locationUri = b.location_name.toLowerCase().replace(/\s/gi, '-')
                const locationHTML = $renderLocation(b.location_id, b.location_name, locationUri)
                return {
                  ...b,
                  location_html: locationHTML
                }
              }) || []
            return { ...a, addresses }
          })
        }

        if (mergers_and_acquisitions) {
          // TODO: TEMPORARY SOLUTION
          result.participantsIds = mergers_and_acquisitions
            .map((a) => a.participants?.map((b) => b.legal_entity_id) || [])
            .flat()
          // END OF SOLUTION
          result.mergers_and_acquisitions = mergers_and_acquisitions.map((a) => {
            const dates =
              a.dates?.map((b) => ({
                ...b,
                date_full: b?.date_full.split(' ')[0] || '',
                type_name: $util.capitalize(b.type.replaceAll('_', ' '))
              })) || []

            return { ...a, dates }
          })
        }

        if (real_estate) {
          result.locationsIds = real_estate.map((a) => a.real_estate.registry_location_id)
        }

        if (accounting) {
          const dateTypesPriority = [
            'reporting_period_actual',
            'reporting_period_end_actual',
            'report_actual'
          ]
          const filteredAccounting = accounting
            .filter((a) => a.dates && a.accounting_lines)
            .filter(({ dates }) => dates.some((a) => dateTypesPriority.includes(a.type)))
          const accountingLines = filteredAccounting.flatMap((account) =>
            account.accounting_lines.filter((a) => a.accounting_line_name)
          )
          const types = $util.unique(accountingLines.map((a) => a.accounting_line_name))
          result.accounting = types.map((type) => ({
            type,
            type_name: type,
            items: filteredAccounting
              .map((account) => {
                const accounting_lines = account.accounting_lines.filter(
                  (a) => a.accounting_line_name === type
                )
                const dates = account.dates
                  .map((date) => {
                    let type_name
                    if (date.date_quarter) type_name = `${date.date_year} (Q${date.date_quarter})`
                    else if (date.date_year) type_name = String(date.date_year)
                    if (type_name) return { ...date, type_name }
                    return null
                  })
                  .filter((a) => a)
                const date = dates.find((a) => dateTypesPriority.find((b) => b === a.type))
                return { ...account, accounting_lines, date, dates }
              })
              .filter((a) => a)
          }))
        }

        if (taxes) {
          const types = $util.unique(taxes.map((a) => a.type))

          result.taxes = types.map((type) => ({
            type,
            type_name: $util.capitalize(type.replaceAll('_', ' ')),
            items: taxes
              .filter((tax) => tax.type === type)
              .map((tax) => {
                const dates =
                  tax.dates?.map((date) => {
                    let type_name
                    if (date.date_quarter) type_name = `${date.date_year} (Q${date.date_quarter})`
                    else type_name = String(date.date_year)
                    return { ...date, type_name }
                  }) || []
                const amounts =
                  tax.amounts?.map((b) => ({
                    ...b,
                    type_name: $util.capitalize(b.type.replaceAll('_', ' '))
                  })) || []
                return { ...tax, dates, amounts }
              })
          }))
        }
        if (products_and_services) {
          result.products_and_services = products_and_services.map((a) => {
            const indicators =
              a.indicators?.map((b) => ({
                ...b,
                type_name: $util.capitalize(b.type.replaceAll('_', ' '))
              })) || []

            return { ...a, indicators }
          })
        }
        if (inspections_and_violations) {
          result.inspections_and_violations = inspections_and_violations.map((a) => {
            const inspections_and_violations_data =
              a.inspections_and_violations_data?.map((b) => ({
                ...b,
                type_name: $util.capitalize(b.type.replaceAll('_', ' '))
              })) || []
            const dates =
              a.dates?.map((b) => ({
                ...b,
                type_name: $util.capitalize(b.type.replaceAll('_', ' '))
              })) || []

            return { ...a, dates, inspections_and_violations_data }
          })
        }
        if (transactions) {
          result.transactions = transactions.map((a) => {
            const dates =
              a.dates?.map((b) => ({
                ...b,
                type_name: $util.capitalize(b.type.replaceAll('_', ' '))
              })) || []
            const amounts =
              a.amounts?.map((b) => ({
                ...b,
                type_name: $util.capitalize(b.type.replaceAll('_', ' '))
              })) || []
            return { ...a, dates, amounts }
          })
        }

        result.isAdvancedProfile = computeLegalEntityAdvancedStatus(result)

        return result
      })
      return result
    },
    getMembers: (data) => {
      const result = data.map((a) => {
        const result = { ...a }
        const { legal_entities } = a
        const { members } = a

        if (legal_entities) {
          result.legal_entities = legal_entities[0]
          if (Object.hasOwn(result.legal_entities, 'status_id')) {
            result.legal_entities.status_html = renderUtil.computeStatus({
              status_id: result.legal_entities.status_id,
              status_name: result.legal_entities.status_name
            })
            result.legal_entities.status_text = result.legal_entities.status_name
          }
          if (Object.hasOwn(result.legal_entities, 'registry_location_name')) {
            result.legal_entities.registry_location_uri = $util.convNameToUri(
              result.legal_entities.registry_location_name
            )
            result.legal_entities.jurisdiction_html = $renderLocation(
              result.legal_entities.registry_location_id,
              result.legal_entities.registry_location_name,
              result.legal_entities.registry_location_uri
            )
          }
        }

        if (members) {
          const typeNames = {}
          result.members.names[0].name_components.forEach((a) => {
            typeNames[a.type] = a.name
          })

          const {
            individual_first_name,
            individual_middle_name,
            individual_last_name,
            individual_name_postfix
          } = typeNames

          const nameParts = [
            individual_first_name,
            individual_middle_name,
            individual_last_name,
            individual_name_postfix
          ].filter(Boolean)

          result.members.combinedNames = result.members.name
            ? result.members.name
            : nameParts.join(' ')
        }

        return result
      })

      return result
    },
    getRealEstate: (data) => {
      const result = data.map((a) => {
        const result = { ...a }
        const { real_estate } = a
        const {
          real_estate: {
            registry_location_id,
            registry_location_name,
            registry_location_uri,
            categories
          }
        } = real_estate

        result.real_estate.real_estate.jurisdiction_html = $renderLocation(
          registry_location_id,
          registry_location_name,
          registry_location_uri
        )

        if (categories) {
          const { category_name, category_uri, category_id } = categories[0]
          if (category_name && category_uri && category_id) {
            const href = `/real-estate/search/f/category-${category_uri}-${category_id}/`
            result.real_estate.real_estate.category_html = `<a class="blue-link" href="${href}" target="_blank">${category_name}</>`
          }
        }
        return result
      })
      return result
    },
    getProducts: (data) =>
      data.map((a) => {
        const { id, credits, translations } = a
        const [{ name, unit }] = translations
        return { id, name, unit, credits }
      }),
    // getSubscriptions: (data) =>
    //   data.map((a) => ({
    //     ...a,
    //     id: Number(a.id),
    //     days: Number(a.days),
    //     ...a.translations.find((b) => b.language_id === 41)
    //   })),
    getHelpimiTopics: (data) => {
      const topics = data.map((a) => {
        const item = { ...a, ...a.translations[0] }
        return {
          ...item,
          text: item.short_description,
          href: `/info/pages/${item.uri}-${item.id}/`
        }
      })
      $util.sortByName(topics)
      for (const topic of topics) {
        const { kb_child_topics } = topic
        for (const child of kb_child_topics) {
          const index = topics.findIndex((a) => Number(a.id) === Number(child.id))
          if (index && topics[index]) topics[index].parent_topic = topic
        }
      }
      return topics
    },
    getBrowsingHistory: ({ history, entities }) => {
      const { getID } = ctx.$entities[params.subtypes]

      return history
        .map((item) => {
          const found = entities.find((a) => Number(getID(a)) === Number(item.object_id))
          return found
            ? {
                ...found,
                date: item.created_at
              }
            : null
        })
        .filter((a) => a)
    }
  }

  const handler = endpoints[endpoint]
  return handler ? handler(data) : data
}
