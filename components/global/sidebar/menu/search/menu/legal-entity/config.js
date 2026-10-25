const main = {
  // [icon, code, filtersApiKey]
  'Basic data': ['info', 'le_le', 'le_legal_entities'],
  Accounting: ['paid', 'le_ac', 'le_accounting'],
  Assets: ['hub'],
  'Bank accounts': ['account_balance_wallet', 'le_ba', 'le_bank_accounts'],
  'Branches and offices': ['location_city', 'le_br', 'le_branches'],
  Capital: ['account_balance', 'le_sh', 'le_shares'],
  Contacts: ['phone', 'le_ct', 'le_contacts'],
  Facilities: ['factory', 'le_fa', 'facilities'],
  Identifiers: ['barcode', 'le_id', 'identifiers'],
  'Inspections and violations': ['warning', 'le_iv', 'inspections_and_violations'],
  Liabilities: ['handshake', 'le_lb', 'liabilities'],
  Connections: ['group', 'le_mb', 'le_members'],
  'Mergers and acquisitions': ['merge', 'le_ma', 'mergers_and_acquisitions'],
  'Permits and licenses': ['domain_verification', 'le_pm', 'permits'],
  'Products and services': ['bubble_chart', 'le_ps', 'products_and_services'],
  Registers: ['list_alt', 'le_rg', 'registers'],
  Taxes: ['receipt', 'le_tx', 'taxes'],
  Transactions: ['payments', 'le_tr', 'transactions']
}
const sub = {
  // [code, filtersApiKey]
  'Assets.Domain names': ['do_do', 'do_do'],
  'Assets.Intellectual property.Industrial designs': ['ip_id', 'ip_id'],
  'Assets.Intellectual property.Patents': ['ip_pt', 'ip_pt'],
  'Assets.Intellectual property.Plant variety rights': ['ip_pv', 'ip_pv'],
  'Assets.Intellectual property.Trademarks': ['ip_tm', 'ip_tm'],
  'Assets.Real estate.Assessed values': ['re_av', 're_assessed_values'],
  'Assets.Real estate.Connections': ['re_mb', 're_members'],
  'Assets.Real estate.Permits': ['re_pm', 're_permits'],
  'Assets.Real estate.Real estate': ['re_re', 're_re'],
  'Assets.Real estate.Sales': ['re_sl', 're_sales'],
  'Assets.Transport.Aircraft.Aircraft': ['ac_ac', 'ac_aircrafts'],
  'Assets.Transport.Aircraft.Connections': ['ac_mb', 'ac_members'],
  'Assets.Transport.Motor vehicles.Commercial use': ['am_cu', 'am_commercial_use'],
  'Assets.Transport.Motor vehicles.Connections': ['am_mb', 'am_members'],
  'Assets.Transport.Motor vehicles.Motor vehicles': ['am_rt', 'am_road_transport'],
  'Assets.Transport.Motor vehicles.Odometer reading': ['am_or', 'am_odometer_reading'],
  'Assets.Transport.Motor vehicles.Recalls': ['am_rc', 'am_recalls'],
  'Assets.Transport.Motor vehicles.Relocations': ['am_rl', 'am_relocations'],
  'Assets.Transport.Motor vehicles.Road accidents': ['am_ra', 'am_road_accidents'],
  'Assets.Transport.Motor vehicles.Sales': ['am_sl', 'am_sales'],
  'Assets.Transport.Motor vehicles.Thefts': ['am_th', 'am_thefts'],
  'Assets.Transport.Motor vehicles.Unclaimed motor vehicles': [
    'am_un',
    'am_unclaimed_road_transport'
  ],
  'Assets.Transport.Motor vehicles.Vehicle inspections': ['am_iv', 'am_vehicle_inspections'],
  'Assets.Transport.Vessels.Vessels': ['ve_ve', 've_vessels'],
  'Assets.Transport.Vessels.Connections': ['ve_mb', 've_members']
}

export default {
  main,
  sub
}
