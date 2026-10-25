<template lang="pug">
EntitiesType(:items="items" :headers="headers" :breadcrumbs="breadcrumbs")
</template>

<script>
import EntitiesType from '@/components/pages/entities/type.vue'

export default {
  name: 'CompaniesSizes',
  components: {
    EntitiesType
  },
  async asyncData({ store }) {
    const filters = await store.dispatch('search/getFilters', 'legal_entity').catch(() => {})
    const sizes = (filters?.le_legal_entities?.types_by_size || []).map((a) => ({
      ...a,
      href: `/companies/search/f/size-${a.name.toLowerCase()}/`
    }))
    const headers = [
      {
        name: 'Size',
        id: 'name',
        href: 'href'
      },
      {
        name: 'Companies',
        id: 'total_records'
      }
    ]

    return {
      filters,
      headers,
      items: sizes,
      breadcrumbs: [
        'Companies',
        {
          name: 'Search',
          href: '/companies/search/'
        },
        'Sizes'
      ]
    }
  },
  head() {
    return {
      title: 'Database of companies by size — Search companies by size — Dagment',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: 'Search companies by size. List of businesses by size and number of employees.'
        },
        { hid: 'keywords', name: 'keywords', content: 'company sizes, business size' }
      ]
    }
  }
}
</script>
