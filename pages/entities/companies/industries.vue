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
import industries from '@/helpers/data/static/industries'

export default {
  name: 'CompaniesJurisdictions',
  components: {
    EntityDirectories
  },
  async asyncData({ store, $util, i18n, route, localePath }) {
    const filters = await store.dispatch('search/getFilters', 'legal_entity').catch(() => {})
    const industriesFilters = filters.le_legal_entities.industries
    const items = industries
      .filter((a) => !a.parent_industries.length)
      .map((a) => {
        const html = `<a class="blue-link" href="${localePath(
          `/companies/directories/industries/f/${a.uri}-${a.id}/`
        )}">${a.name}</a>`
        const total_records =
          industriesFilters.find((b) => b.id === Number(a.id))?.total_records || ''
        const totalRecordsHtml = total_records
          ? `<a class="blue-link" href="${localePath(
              `/companies/search/f/industry-${a.uri}-${a.id}/`
            )}">${total_records}</a>`
          : total_records
        return { ...a, html, total_records, total_records_html: totalRecordsHtml }
      })

    $util.sortByKey(items, 'text')

    const count = '132,410,173'
    const title = 'List of industries — All business activities and sectors'
    // TODO: count is hardcode
    const description = `${count} companies by industry. List of business activities with the number of companies for each NAICS, ISIC code`
    const head = getEntityDirectoriesMeta({ $i18n: i18n, $route: route, title, description })

    return {
      head,
      sort: 'name',
      headers: [
        {
          id: 'html',
          name: 'Industry'
        },
        {
          id: 'total_records_html',
          name: 'Companies'
        }
      ],
      items,
      sorts: [
        {
          id: 'name',
          name: 'Industry'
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
        'Industries'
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
