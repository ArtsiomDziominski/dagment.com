const sections = {
  addresses: (code) => ({
    'Addresses.Components.Components.Component #1': [
      `${code}_address_component_names`,
      'address_component_types'
    ],
    'Addresses.Components.Types': [
      `${code}_address_component_types`,
      'address_component_types',
      'Component types'
    ],
    'Addresses.Dates.Dates.Date #1': [`${code}_address`, 'address_date_types'],
    'Addresses.Dates.Types': [`${code}_address_date_types`, 'address_date_types', 'Date types'],
    'Addresses.Locations': [`${code}_address_locations`, 'address_types', 'address_locations'],
    'Addresses.Types': [`${code}_address_types`, 'address_types']
  }),
  amount: (code) => ({
    'Amounts.Amounts': [`${code}_amounts`],
    'Amounts.Currencies': [
      'valueSelect',
      `${code}_amount_currencies`,
      'amount_currencies',
      'Currencies'
    ],
    'Amounts.Data.Data': [
      'selectStartsWithValueInput',
      `${code}_amount_data`,
      'amount_data_types',
      'Data types'
    ],
    'Amounts.Data.Types': [`${code}_amount_data_types`, 'amount_data_types', 'Data types'],
    'Amounts.Dates.Dates.Date #1': [`${code}_amount`, 'amount_date_types'],
    'Amounts.Dates.Types': [`${code}_amount_date_types`, 'amount_date_types', 'Date types'],
    'Amounts.Payment methods': [
      'valueSelect',
      `${code}_amount_payment_methods`,
      'amount_payment_methods',
      'Payment methods'
    ],
    'Amounts.Statuses': ['valueSelect', `${code}_amount_statuses`, 'amount_statuses', 'Statuses'],
    'Amounts.Types': [`${code}_amount_types`, 'amount_types', 'Types']
  }),
  authoritiesShort: (code, { type }) => ({
    'Authorities.Authorities': [`${code}_${type}_authorities`],
    'Authorities.Locations': [
      'valueSelect',
      `${code}_${type}_authority_locations`,
      `${type}_authority_locations`,
      'Authority locations'
    ]
  }),
  classes: (code, { status = false }) => {
    const result = {
      'Classes.Classes': ['valueSelect', `${code}_classes`, 'classes', 'Classes'],
      'Classes.Data.Data': [
        'selectStartsWithValueInput',
        `${code}_class_data`,
        'class_data_types',
        'Data types'
      ],
      'Classes.Data.Types': [`${code}_class_data_types`, 'class_data_types', 'Data types'],
      'Classes.Features.Features.Feature #1': [`${code}_class_indicators`, 'class_indicator_types'],
      'Classes.Features.Types': [
        `${code}_class_indicator_types`,
        'class_indicator_types',
        'Features'
      ]
    }
    if (status) {
      result['Classes.Statuses.Data.Data'] = [
        'selectStartsWithValueInput',
        `${code}_class_status_data`,
        'class_status_data_types',
        'Data types'
      ]
      result['Classes.Statuses.Data.Types'] = [
        `${code}_class_status_data_types`,
        'class_status_data_types',
        'Data types'
      ]
      result['Classes.Statuses.Dates.Dates.Date #1'] = [
        `${code}_class_status`,
        'class_status_date_types'
      ]
      result['Classes.Statuses.Dates.Types'] = [
        `${code}_class_status_date_types`,
        'class_status_date_types',
        'Date types'
      ]
      result['Classes.Statuses.Statuses'] = [`${code}_class_statuses`]
    }

    return result
  },
  data: (code, { type }) => ({
    'Data.Data': [
      'selectStartsWithValueInput',
      `${code}_${type}_data`,
      `${type}_data_types`,
      'Data types'
    ],
    'Data.Types': [`${code}_${type}_data_types`, `${type}_data_types`, 'Data types']
  }),
  dataSource: (code) => ({
    'Data sources.Locations': [
      'valueSelect',
      `${code}_data_source_locations`,
      'data_source_locations',
      'Locations'
    ]
  }),
  dates: (code) => ({
    'Dates.Dates.Date #1': [code, 'date_types'],
    'Dates.Types': [`${code}_date_types`, 'date_types', 'Date types']
  }),
  documents: (code) => ({
    'Documents.Addresses.Components.Components.Component #1': [
      `${code}_document_address_component_names`,
      'document_address_component_types'
    ],
    'Documents.Addresses.Components.Types': [
      `${code}_document_address_component_types`,
      'document_address_component_types',
      'Component types'
    ],
    'Documents.Addresses.Locations': [
      `${code}_document_address_locations`,
      'document_address_types',
      'document_address_locations'
    ],
    'Documents.Addresses.Types': [`${code}_document_address_types`, 'document_address_types'],
    'Documents.Authorities.Authorities': [`${code}_document_authorities`],
    'Documents.Authorities.Locations': [
      'valueSelect',
      `${code}_document_authority_locations`,
      'document_authority_locations',
      'Authority locations'
    ],
    'Documents.Data.Data': [
      'selectStartsWithValueInput',
      `${code}_document_data`,
      'document_data_types',
      'Data types'
    ],
    'Documents.Data.Types': [`${code}_document_data_types`, 'document_data_types', 'Data types'],
    'Documents.Dates.Dates.Date #1': [`${code}_document`, 'document_date_types'],
    'Documents.Dates.Types': [`${code}_document_date_types`, 'document_date_types', 'Date types'],
    'Documents.Identifiers.Identifiers': [
      `${code}_document_identifiers`,
      'document_identifier_types'
    ],
    'Documents.Identifiers.Types': [
      `${code}_document_identifier_types`,
      'document_identifier_types',
      'Identifier types'
    ],
    'Documents.Types': [`${code}_document_types`, 'document_types', 'Types']
  }),
  events: (code) => ({
    'Events.Data.Data': [
      'selectStartsWithValueInput',
      `${code}_event_data`,
      'event_data_types',
      'Data types'
    ],
    'Events.Data.Types': [`${code}_event_data_types`, 'event_data_types', 'Data types'],
    'Events.Dates.Dates.Date #1': [`${code}_event`, 'event_date_types'],
    'Events.Dates.Types': [`${code}_event_date_types`, 'event_date_types', 'Date types'],
    'Events.Statuses.Dates.Dates.Date #1': [`${code}_event_status`, 'event_status_date_types'],
    'Events.Statuses.Dates.Types': [
      `${code}_event_status_date_types`,
      'event_status_date_types',
      'Date types'
    ],
    'Events.Statuses.Statuses': [`${code}_event_statuses`],
    'Events.Types': [`${code}_event_types`, 'event_types', 'Event types']
  }),
  features: (code) => ({
    'Features.Data.Data': [
      'selectStartsWithValueInput',
      `${code}_indicator_data`,
      'indicator_data_types',
      'Data types'
    ],
    'Features.Data.Types': [`${code}_indicator_data_types`, 'indicator_data_types', 'Data types'],
    'Features.Dates.Dates.Date #1': [`${code}_indicator`, 'indicator_date_types'],
    'Features.Dates.Types': [`${code}_indicator_date_types`, 'indicator_date_types', 'Date types'],
    'Features.Features.Feature #1': [`${code}_indicators`, 'indicator_types'],
    'Features.Types': [`${code}_indicator_types`, 'indicator_types', 'Indicator types']
  }),
  identifiers: (code) => ({
    'Identifiers.Addresses.Components.Components.Component #1': [
      `${code}_identifier_address_component_names`,
      'identifier_address_component_types'
    ],
    'Identifiers.Addresses.Components.Types': [
      `${code}_identifier_address_component_types`,
      'identifier_address_component_types',
      'Component types'
    ],
    'Identifiers.Addresses.Locations': [
      `${code}_identifier_address_locations`,
      'identifier_address_types',
      'identifier_address_locations'
    ],
    'Identifiers.Addresses.Types': [`${code}_identifier_address_types`, 'identifier_address_types'],
    'Identifiers.Authorities.Authorities': [`${code}_identifier_authorities`],
    'Identifiers.Authorities.Locations': [
      'valueSelect',
      `${code}_identifier_authority_locations`,
      'identifier_authority_locations',
      'Authority locations'
    ],
    'Identifiers.Dates.Dates.Date #1': [`${code}_identifier`, 'identifier_date_types'],
    'Identifiers.Dates.Types': [`${code}_identifier_date_types`, 'identifier_date_types', ''],
    'Identifiers.Identifiers': [`${code}_identifiers`, 'identifier_types'],
    'Identifiers.Types': [`${code}_identifier_types`, 'identifier_types', 'Identifier types']
  }),
  names: (code, { addresses = false, dates = false }) => {
    const result = {}
    if (addresses) {
      result['Names.Addresses.Components.Components.Component #1'] = [
        `${code}_name_address_component_names`,
        'name_address_component_types'
      ]
      result['Names.Addresses.Components.Types'] = [
        `${code}_name_address_component_types`,
        'name_address_component_types',
        'Component types'
      ]
      result['Names.Addresses.Locations'] = [
        `${code}_name_address_locations`,
        'name_address_types',
        'name_address_locations'
      ]
    }
    if (dates) {
      result['Names.Dates.Dates.Date #1'] = [`${code}_name`, 'name_date_types']
      result['Names.Dates.Types'] = [`${code}_name_date_types`, 'name_date_types', 'Date types']
    }
    result['Names.Names.Name #1'] = [
      'selectStartsWithValueInput',
      `${code}_names`,
      'name_types',
      'Name types'
    ]
    result['Names.Types'] = [`${code}_name_types`, 'name_types', 'Name types']
    return result
  },
  numberOfRecords: (code) => ({
    'Number of records': {
      param: `${code}_number_of_records[from=][to=][availability=]`,
      fields: ['numberInput']
    }
  }),
  participants: (code) => ({
    'Participants.Addresses.Components.Components.Component #1': [
      `${code}_participant_address_component_names`,
      'participant_address_component_types'
    ],
    'Participants.Addresses.Components.Types': [
      `${code}_participant_address_component_types`,
      'participant_address_component_types',
      'Component types'
    ],
    'Participants.Addresses.Dates.Dates.Date #1': [
      `${code}_participant_address`,
      'participant_address_date_types'
    ],
    'Participants.Addresses.Dates.Types': [
      `${code}_participant_address_date_types`,
      'participant_address_date_types',
      'Date types'
    ],
    'Participants.Addresses.Locations': [
      `${code}_participant_address_locations`,
      'participant_address_types',
      'participant_address_locations'
    ],
    'Participants.Addresses.Types': [
      `${code}_participant_address_locations`,
      'participant_address_types'
    ],
    'Participants.Contacts.Contacts': [
      'selectStartsWithValueInput',
      `${code}_participant_contacts`,
      'participant_contact_types',
      'Contact types'
    ],
    'Participants.Contacts.Data.Data': [
      'selectStartsWithValueInput',
      `${code}_participant_contact_data`,
      'participant_contact_data_types',
      'Data types'
    ],
    'Participants.Contacts.Data.Types': [
      `${code}_participant_contact_data_types`,
      'participant_contact_data_types',
      'Data types'
    ],
    'Participants.Contacts.Types': [
      `${code}_participant_contact_types`,
      'participant_contact_types',
      'Contact types'
    ],
    'Participants.Dates.Dates.Date #1': [`${code}_participant`, 'participant_date_types'],
    'Participants.Dates.Types': [
      `${code}_participant_date_types`,
      'participant_date_types',
      'Date types'
    ],
    'Participants.Documents.Addresses.Components.Components.Component #1': [
      `${code}_participant_document_address_component_names`,
      'participant_document_address_component_types'
    ],
    'Participants.Documents.Addresses.Components.Types': [
      `${code}_participant_document_address_component_types`,
      'participant_document_address_component_types',
      'Component types'
    ],
    'Participants.Documents.Addresses.Locations': [
      `${code}_participant_document_address_locations`,
      'participant_document_address_types',
      'participant_document_address_locations'
    ],
    'Participants.Documents.Addresses.Types': [
      `${code}_participant_document_address_locations`,
      'participant_document_address_types'
    ],
    'Participants.Documents.Authorities.Authorities': [`${code}_participant_document_authorities`],
    'Participants.Documents.Authorities.Locations': [
      'valueSelect',
      `${code}_participant_document_authorities`,
      'participant_document_authority_locations',
      'Locations'
    ],
    'Participants.Documents.Data.Data': [
      'selectStartsWithValueInput',
      `${code}_participant_document_data`,
      'participant_document_data_types',
      'Data types'
    ],
    'Participants.Documents.Data.Types': [
      `${code}_participant_document_data_types`,
      'participant_document_data_types',
      'Data types'
    ],
    'Participants.Documents.Dates.Dates.Date #1': [
      `${code}_participant_document`,
      'participant_document_date_types'
    ],
    'Participants.Documents.Dates.Types': [
      `${code}_participant_document_date_types`,
      'participant_document_date_types',
      'Date types'
    ],
    'Participants.Documents.Identifiers.Identifiers': [
      `${code}_participant_document_identifiers`,
      'participant_document_identifier_types'
    ],
    'Participants.Documents.Identifiers.Types': [
      `${code}_participant_document_identifier_types`,
      'participant_document_identifier_types',
      'Identifier types'
    ],
    'Participants.Documents.Types': [
      `${code}_participant_document_types`,
      'participant_document_types',
      'Types'
    ],
    'Participants.Features.Data.Data': [
      'selectStartsWithValueInput',
      `${code}_participant_indicator_data`,
      'participant_indicator_data_types',
      'Data types'
    ],
    'Participants.Features.Data.Types': [
      `${code}_participant_indicator_data_types`,
      'participant_indicator_data_types',
      'Data types'
    ],
    'Participants.Features.Dates.Dates.Date #1': [
      `${code}_participant_indicator`,
      'participant_indicator_date_types'
    ],
    'Participants.Features.Dates.Types': [
      `${code}_participant_indicator_date_types`,
      'participant_indicator_date_types',
      'Date types'
    ],
    'Participants.Features.Features.Feature #1': [
      `${code}_participant_indicators`,
      'participant_indicator_types'
    ],
    'Participants.Features.Types': [
      `${code}_participant_indicator_types`,
      'participant_indicator_types',
      'Indicator types'
    ],
    'Participants.Genders': [
      'valueSelect',
      `${code}_participant_genders`,
      'participant_genders',
      'Genders'
    ],
    'Participants.Identifiers.Addresses.Components.Components.Component #1': [
      `${code}_participant_identifier_address_component_names`,
      'participant_identifier_address_component_types'
    ],
    'Participants.Identifiers.Addresses.Components.Types': [
      `${code}_participant_identifier_address_component_types`,
      'participant_identifier_address_component_types',
      'Component types'
    ],
    'Participants.Identifiers.Addresses.Locations': [
      `${code}_participant_identifier_address_locations`,
      'participant_identifier_address_types',
      'participant_identifier_address_locations'
    ],
    'Participants.Identifiers.Addresses.Types': [
      `${code}_participant_identifier_address_locations`,
      'participant_identifier_address_types'
    ],
    'Participants.Identifiers.Authorities.Authorities': [
      `${code}_participant_identifier_authorities`
    ],
    'Participants.Identifiers.Authorities.Locations': [
      'valueSelect',
      `${code}_participant_identifier_authority_locations`,
      'participant_identifier_authority_locations',
      'Authority locations'
    ],
    'Participants.Identifiers.Dates.Dates.Date #1': [
      `${code}_participant_identifier`,
      'participant_identifier_date_types'
    ],
    'Participants.Identifiers.Dates.Types': [
      `${code}_participant_identifier_date_types`,
      'participant_identifier_date_types',
      'Date types'
    ],
    'Participants.Identifiers.Identifiers': [
      `${code}_participant_identifiers`,
      'participant_identifier_types'
    ],
    'Participants.Identifiers.Types': [
      `${code}_participant_identifier_types`,
      'participant_identifier_types',
      'Identifier types'
    ],
    'Participants.Legal entity types': [
      'valueSelect',
      `${code}_participant_entity_types`,
      'participant_entity_types',
      'Entity types'
    ],
    'Participants.Matching levels': [
      'valueSelect',
      `${code}_participant_matching_levels`,
      'participant_matching_levels',
      'Levels'
    ],
    'Participants.Names.Names.Name #1': [
      'selectStartsWithValueInput',
      `${code}_participant_names`,
      'participant_name_types',
      'Name types'
    ],
    'Participants.Names.Types': [
      `${code}_participant_name_types`,
      'participant_name_types',
      'Name types'
    ],
    'Participants.Nationalities': [
      'valueSelect',
      `${code}_participant_nationalities`,
      'participant_nationalities',
      'Nationalities'
    ],
    'Participants.Positions.Dates.Dates.Date #1': [
      `${code}_participant_position`,
      'participant_position_date_types'
    ],
    'Participants.Positions.Dates.Types': [
      `${code}_participant_position_date_types`,
      'participant_position_date_types',
      'Date types'
    ],
    'Participants.Positions.Positions': [
      'valueSelect',
      `${code}_participant_positions`,
      'participant_positions',
      'Positions'
    ],
    'Participants.Race': ['valueSelect', `${code}_participant_race`, 'participant_race', 'Race'],
    'Participants.Roles.Dates.Dates.Date #1': [
      `${code}_participant_role`,
      'participant_role_date_types'
    ],
    'Participants.Roles.Dates.Types': [
      `${code}_participant_role_date_types`,
      'participant_role_date_types',
      'Date types'
    ],
    'Participants.Roles.Roles': [
      'valueSelect',
      `${code}_participant_roles`,
      'participant_roles',
      'Roles'
    ],
    'Participants.Specifications.Data.Data': [
      'selectStartsWithValueInput',
      `${code}_participant_specification_data`,
      'participant_specification_data_types',
      'Data types'
    ],
    'Participants.Specifications.Data.Types': [
      `${code}_participant_specification_data_types`,
      'participant_specification_data_types',
      'Data types'
    ],
    'Participants.Specifications.Dates.Dates.Date #1': [
      `${code}_participant_specification`,
      'participant_specification_date_types'
    ],
    'Participants.Specifications.Dates.Types': [
      `${code}_participant_specification_date_types`,
      'participant_specification_date_types',
      'Date types'
    ],
    'Participants.Specifications.Measures': [
      'valueSelect',
      `${code}_participant_specification_measures`,
      'participant_specification_measures',
      'Measures'
    ],
    'Participants.Specifications.Specifications.Specification #1': [
      `${code}_participant_specifications`,
      'participant_specification_types',
      'participant_specification_measures'
    ],
    'Participants.Specifications.Types': [
      `${code}_participant_specification_types`,
      'participant_specification_types',
      'Specification types'
    ],
    'Participants.Types': [`${code}_participant_types`, 'participant_types', 'Types']
  }),
  placesOfBusiness: (code) => ({
    'Places of business.Addresses.Components.Components.Component #1': [
      `${code}_place_of_business_address_component_names`,
      'place_of_business_address_component_types'
    ],
    'Places of business.Addresses.Components.Types': [
      `${code}_place_of_business_address_component_types`,
      'place_of_business_address_component_types',
      'Component types'
    ],
    'Places of business.Addresses.Locations': [
      `${code}_place_of_business_address_locations`,
      'place_of_business_address_types',
      'place_of_business_address_locations'
    ],
    'Places of business.Addresses.Types': [
      `${code}_place_of_business_address_types`,
      'place_of_business_address_types'
    ],
    'Places of business.Data.Data': [
      'selectStartsWithValueInput',
      `${code}_place_of_business_data`,
      'place_of_business_data_types',
      'Data types'
    ],
    'Places of business.Data.Types': [
      `${code}_place_of_business_data_types`,
      'place_of_business_data_types',
      'Data types'
    ]
  }),
  priorities: (code) => ({
    'Priorities.Addresses.Components.Components.Component #1': [
      `${code}_priority_address_component_names`,
      'priority_address_component_types'
    ],
    'Priorities.Addresses.Components.Types': [
      `${code}_priority_address_component_types`,
      'priority_address_component_types',
      'Component types'
    ],
    'Priorities.Addresses.Locations': [
      `${code}_priority_address_locations`,
      'priority_address_types',
      'priority_address_locations'
    ],
    'Priorities.Addresses.Types': [`${code}_priority_address_types`, 'priority_address_types'],
    'Priorities.Dates.Dates.Date #1': [`${code}_priority`, 'priority_date_types'],
    'Priorities.Dates.Types': [`${code}_priority_date_types`, 'priority_date_types', 'Date types']
  }),
  productsAndServices: (code) => ({
    'Products and services.Addresses.Components.Components.Component #1': [
      `${code}_products_and_services_address_component_names`,
      'products_and_services_address_component_types'
    ],
    'Products and services.Addresses.Components.Types': [
      `${code}_products_and_services_address_component_types`,
      'products_and_services_address_component_types',
      'Component types'
    ],
    'Products and services.Addresses.Locations': [
      `${code}_products_and_services_address_locations`,
      'products_and_services_address_types',
      'products_and_services_address_locations'
    ],
    'Products and services.Addresses.Types': [
      `${code}_products_and_services_address_types`,
      'products_and_services_address_types'
    ],
    'Products and services.Amounts.Amounts': [`${code}_products_and_services_amounts`],
    'Products and services.Amounts.Currencies': [
      'valueSelect',
      `${code}_products_and_services_amount_currencies`,
      'products_and_services_amount_currencies',
      'Currencies'
    ],
    'Products and services.Amounts.Types': [
      `${code}_products_and_services_amount_types`,
      'products_and_services_amount_types',
      'Types'
    ],
    'Products and services.Brands': [
      'valueSelect',
      `${code}_products_and_services_brands`,
      'products_and_services_brands',
      'Brands'
    ],
    'Products and services.Data.Data': [
      'selectStartsWithValueInput',
      `${code}_products_and_services_data`,
      'products_and_services_data_types',
      'Data types'
    ],
    'Products and services.Data.Types': [
      `${code}_products_and_services_data_types`,
      'products_and_services_data_types',
      'Data types'
    ],
    'Products and services.Dates.Dates.Date #1': [
      `${code}_products_and_services`,
      'products_and_services_date_types'
    ],
    'Products and services.Dates.Types': [
      `${code}_products_and_services_date_types`,
      'products_and_services_date_types',
      'Date types'
    ],
    'Products and services.Features.Features.Feature #1': [
      `${code}_products_and_services_indicators`,
      'products_and_services_indicator_types'
    ],
    'Products and services.Features.Types': [
      `${code}_products_and_services_indicator_types`,
      'products_and_services_indicator_types',
      'Indicator types'
    ],
    'Products and services.Products': ['valueSelect', `${code}_products`, 'products', 'Products'],
    'Products and services.Quantity.Measures': [
      'valueSelect',
      `${code}_products_and_services_quantity_measures`,
      'products_and_services_quantity_measures',
      'Measures'
    ],
    'Products and services.Quantity.Quantity': {
      param: `${code}_products_and_services_quantity[from=][to=][availability=][measure=]`,
      fields: [
        {
          type: 'select',
          paramPart: 'measure=',
          filtersKey: 'products_and_services_quantity_measures',
          placeholderPart: 'Measures'
        },
        'numberInput'
      ]
    },
    'Products and services.Services': ['valueSelect', `${code}_services`, 'services', 'Services'],
    'Products and services.Specifications.Measures': [
      'valueSelect',
      `${code}_products_and_services_specification_measures`,
      'products_and_services_specification_measures',
      'Measures'
    ],
    'Products and services.Specifications.Specifications.Specification #1': [
      `${code}_products_and_services_specifications`,
      'products_and_services_specification_types',
      'products_and_services_specification_measures'
    ],
    'Products and services.Specifications.Types': [
      `${code}_products_and_services_specification_types`,
      'products_and_services_specification_types',
      'Types'
    ]
  }),
  specifications: (code) => ({
    'Specifications.Data.Data': [
      'selectStartsWithValueInput',
      `${code}_specification_data`,
      'specification_data_types',
      'Data types'
    ],
    'Specifications.Data.Types': [
      `${code}_specification_data_types`,
      'specification_data_types',
      'Data types'
    ],
    'Specifications.Dates.Dates.Date #1': [
      `${code}_specification`,
      'specification_date_types',
      'Date types'
    ],
    'Specifications.Dates.Types': [
      `${code}_specification_date_types`,
      'specification_date_types',
      'Date types'
    ],
    'Specifications.Measures': [
      'valueSelect',
      `${code}_specification_measures`,
      'specification_measures',
      'Measures'
    ],
    'Specifications.Specifications.Specification #1': [
      `${code}_specifications`,
      'specification_types',
      'specification_measures'
    ],
    'Specifications.Types': [
      `${code}_specification_types`,
      'specification_types',
      'Specification types'
    ]
  }),
  statuses: (code) => ({
    'Statuses.Data.Data': [
      'selectStartsWithValueInput',
      `${code}_status_data`,
      'status_data_types',
      'Data types'
    ],
    'Statuses.Data.Types': [`${code}_status_data_types`, 'status_data_types', 'Data types'],
    'Statuses.Dates.Dates.Date #1': [`${code}_status`, 'status_date_types'],
    'Statuses.Dates.Types': [`${code}_status_date_types`, 'status_date_types', 'Date types'],
    'Statuses.Statuses': [`${code}_statuses`]
  }),
  types: (code, { type = 'types', placeholder = 'Types' }) => ({
    Types: [`${code}_${type}`, type, placeholder]
  }),
  jurisdictions: (code, { type }) => ({
    Jurisdictions: ['valueSelect', `${code}_${type}`, type, 'Jurisdictions']
  })
}

export default (sectionKey, code, options = {}) => sections[sectionKey](code, options)
