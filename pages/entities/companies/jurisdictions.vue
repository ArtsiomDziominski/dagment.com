<template lang="pug">
EntityDirectories(
  :sort="sort"
  :items="items"
  :headers="headers"
  :breadcrumbs="breadcrumbs"
  :sorts="sorts"
  @sort="onSort"
)
</template>

<script>
import EntityDirectories from '@/components/pages/entities/directories.vue'
import getEntityDirectoriesMeta from '@/helpers/logic/get-entity-directories-meta'

export default {
  name: 'CompaniesJurisdictions',
  components: {
    EntityDirectories
  },
  async asyncData({ store, $util, $renderLocation, i18n, route }) {
    const filters = await store.dispatch('search/getFilters', 'legal_entity').catch(() => {})
    const items = filters.le_legal_entities.registry_locations.map((a) => {
      const { name, id } = a
      const uri = $util.convNameToUri(name)
      const { text, html } = $renderLocation(id, name, uri, 'decompose')
      return { ...a, html, text }
    })

    $util.sortByKey(items, 'text')

    const count = '132,410,173'
    const title = 'List of world business registers — Number of companies by country'
    // TODO: count is hardcode
    const description = `${count} companies by country. List of business registers with the number of registered companies`
    const head = getEntityDirectoriesMeta({ $i18n: i18n, $route: route, title, description })

    return {
      head,
      sort: 'text',
      headers: [
        {
          id: 'html',
          name: 'Jurisdiction'
        },
        {
          id: 'total_records',
          name: 'Companies'
        }
      ],
      items,
      sorts: [
        {
          id: 'text',
          name: 'Jurisdiction'
        },
        {
          id: 'total_records',
          name: 'Companies'
        }
      ],
      breadcrumbs: [
        {
          name: 'Companies',
          href: '/companies/search/'
        },
        'Business registers'
      ]
    }
  },
  head() {
    return this.head
  },
  methods: {
    onSort(type) {
      const sortedItems = [...this.items]
      this.$util.sortByKey(sortedItems, type)
      this.items = sortedItems
      this.sort = type
    }
  }
}
</script>
