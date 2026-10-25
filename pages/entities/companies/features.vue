<template lang="pug">
EntitiesType(:items="items" :headers="headers" :breadcrumbs="breadcrumbs")
</template>

<script>
import EntitiesType from '@/components/pages/entities/type.vue'

export default {
  name: 'IndicatorsTypes',
  components: {
    EntitiesType
  },
  scrollToTop: true,
  async asyncData({ store }) {
    const filters = await store.dispatch('search/getFilters', 'legal_entity').catch(() => {})
    const items = (filters?.le_legal_entities?.indicator_types || []).map((a) => ({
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
      items,
      breadcrumbs: [
        'Companies',
        {
          name: 'Search',
          href: '/companies/search/'
        },
        'Indicators'
      ]
    }
  },
  data() {
    return {
      title: 'Companies by feature',
      description: 'Search companies by feature. List of registered businesses by feature.',
      keywords: 'companies by feature, businesses by feature, company features'
    }
  },
  head() {
    return {
      title: this.title,
      meta: [
        { hid: 'description', name: 'description', content: this.description },
        { hid: 'keywords', name: 'keywords', content: this.keywords }
      ]
    }
  }
}
</script>
