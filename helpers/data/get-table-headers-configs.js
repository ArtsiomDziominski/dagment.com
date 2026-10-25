const defaultConfig = {
  'Company legal name': {
    href: true,
    classes: 'fw-700'
  }
}
const configs = {
  '/financial-statements/search/': defaultConfig,
  '/facilities/search/': defaultConfig,
  '/transactions/search/': defaultConfig,
  '/permits/search/': defaultConfig,
  '/violations/search/': defaultConfig,
  '/inspections/search/': defaultConfig,
  '/mergers-and-acquisitions/search/': defaultConfig,
  '/real-estate/search/': defaultConfig,
  '/connections/search/': defaultConfig,
  '/companies/search/': {
    'Legal name': {
      href: true,
      style: 'min-width: 250px; max-width: 250px'
      // classes: 'text-ellipsis'
    },
    'Primary industry': {
      href: true
    },
    Size: {
      href: true
    }
  },
  '/companies/directories/jurisdictions/': {
    Jurisdiction: {
      style: 'width: 1%'
    }
  },
  '/companies/directories/industries/': {
    Industry: {
      classes: 'ws-nowrap',
      style: 'width: 1%'
    }
  },
  '/companies/directories/industries/f/{industry_uri}-{industry_id}/': {
    Industry: {
      classes: 'ws-nowrap',
      style: 'width: 1%'
    }
  },
  '/companies/details/{company_uri}/': {
    'Legal name': {
      href: true,
      style: 'min-width: 250px'
    },
    'Primary industry': {
      href: true
    },
    Size: {
      href: true
    }
  },
  '/companies/lists/': {
    '#': {
      short: true
    },
    List: {
      href: true,
      target: '_self'
    },
    Records: {
      href: true,
      target: '_self'
    }
  },
  '/companies/lists/{list_number}/': {
    '#': {
      short: true
    },
    'Legal name': {
      href: true,
      style: 'min-width: 250px'
    },
    'Primary industry': {
      href: true
    },
    Employees: {
      href: true
    }
  },
  '/companies/monitoring/updates/': {
    '#': {
      short: true
    },
    'Legal name': {
      href: true,
      style: 'min-width: 250px',
      target: '_self'
    },
    'Primary industry': {
      href: true
    },
    Size: {
      href: true
    }
  },
  '/companies/monitoring/updates/reports/': {
    '#': {
      short: true
    },
    'Legal name': {
      href: true,
      style: 'min-width: 250px',
      target: '_self'
    },
    'Primary industry': {
      href: true
    },
    Size: {
      href: true
    }
  },
  '/companies/monitoring/new/': {
    '#': {
      short: true
    },
    Name: {
      style: 'min-width: 250px',
      href: true
    }
  },
  '/companies/history/browsing/': {
    'Legal name': {
      href: true,
      style: 'min-width: 250px'
    },
    Date: {
      classes: 'ws-nowrap'
    },
    'Primary industry': {
      href: true
    },
    Size: {
      href: true
    }
  },
  '/companies/history/search/': {
    Query: {
      href: true
    }
  },
  '/dashboard/orders/': {
    '#': {
      short: true
    }
  },
  '/dashboard/support/': {
    '#': {
      short: true
    },
    Name: {
      href: true
    }
  }
}

export default (routeName) => {
  if (routeName && routeName.includes('/contacts/search/'))
    return {
      'Legal name': {
        href: true,
        style: 'min-width: 250px'
      },
      'Primary industry': {
        href: true
      },
      Size: {
        href: true
      }
    }
  return configs[routeName]
}
