// prettier-ignore
export default {
  '/contacts/search/':[
    `Company contacts search - B2B contact database lookup`,
    `Search verified B2B contacts across millions of companies. Up-to-date comprehensive business emails, phone numbers, fax lines, and websites database.`
  ],
  '/contacts/search/f/industry-{industry_uri}-{industry_id}/': [
    `{count} {industry_name} B2B contacts — Search {industry_name} company contact database — Find business email, website, phone number`,
    `Find {industry_name} B2B contacts like never before. {count} {industry_name} company contact points.`
  ],
  '/contacts/search/f/address-{location_uri}-{location_id}/': [
    `{count} B2B contacts in {jurisdiction_name} — Search {jurisdiction_name} company contact database — Find business email, website, phone number`,
    `Find B2B contacts like never before. {count} company contact points.`
  ],
  '/contacts/search/f/type-{contact_type_uri}/': [
    `Company {contact_type_name} search - B2B contact database lookup`,
    `Search verified B2B {contact_type_name} contacts across millions of companies. Up-to-date comprehensive business {contact_type_name} contact database.`
  ],
  '/contacts/search/f/type-{contact_type_uri}-industry-{industry_uri}-{industry_id}/': [
    `{industry_name} companies {contact_type_name} search - B2B contact database lookup`,
    `Search verified B2B {contact_type_name} contacts across {industry_name} companies. Up-to-date comprehensive {industry_name} business {contact_type_name} contact database.`
  ],
  '/contacts/search/f/type-{contact_type_uri}-industry-{industry_uri}-{industry_id}-address-{location_uri}-{location_id}/': [
    `{location_name} {industry_name} companies {contact_type_name} search`,
    `Search verified B2B {contact_type_name} contacts across {industry_name} companies in {location_name}. Up-to-date comprehensive {industry_name} business {contact_type_name} contact database.`
  ],
  '/contacts/search/f/type-{contact_type_uri}-address-{location_uri}-{location_id}/': [
    `{location_name} companies {contact_type_name} search - B2B contact database lookup`,
    `Search verified B2B {contact_type_name} contacts across companies in {location_name}. Up-to-date comprehensive {location_name} business {contact_type_name} contact database.`
  ],
}
