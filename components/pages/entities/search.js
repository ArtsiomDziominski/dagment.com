export const filtersHeader = {
  le_le_address_locations: [
    {
      id: 'name',
      name: 'Jurisdiction'
    },
    {
      id: '_',
      name: ''
    },
    {
      id: 'parent_location_name',
      name: 'Parent jurisdiction'
    },
    {
      id: 'records',
      name: 'Datasets'
    }
  ]
}

export const filterParams = {
  f_records: { isSearch: true, isFilterForms: true, isSortable: true },
  d_category: { isSearch: true, isFilterForms: false, isSortable: true },
  d_tag: { isSearch: true, isFilterForms: false, isSortable: true },
  d_location: { isSearch: true, isFilterForms: false, isFooterShow: true, isSortable: false },
  d_authority: { isSearch: true, isFilterForms: true, isFooterShow: false, isSortable: true },
  d_use_case: { isSearch: true, isFilterForms: true, isFooterShow: false, isSortable: true },
  f_extension: { isSearch: true, isFilterForms: true, isFooterShow: false, isSortable: true },
}
