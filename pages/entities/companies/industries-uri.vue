<template lang="pug">
EntityDirectories(
  :sort="sort"
  :items="items"
  :headers="headers"
  :breadcrumbs="breadcrumbs"
  :sorts="sorts"
  emptyMessage="No sub industries"
  @sort="onSort"
)
  vButton(v-tooltip="button.tooltip" theme="blue" icon="search" :to="button.href" target="_blank") View companies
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
  async asyncData({ store, $util, i18n, route, params, localePath }) {
    const filters = await store.dispatch('search/getFilters', 'legal_entity').catch(() => {})
    const industriesFilters = filters.le_legal_entities.industries

    const { industryUri } = params
    const industryId = industryUri.split('-').pop()
    const industry = industries.find((a) => a.id === Number(industryId))
    const [parentIndustry] = industry.parent_industries
    const items = industries
      .filter((a) => a.parent_industries.length && a.parent_industries[0].id === Number(industryId))
      .map((a) => {
        const html = `<a class="blue-link" href="${localePath(
          `/companies/directories/industries/f/${a.uri}-${a.id}/`
        )}">${a.name}</a>`
        const total_records =
          industriesFilters.find((b) => b.id === Number(industryId))?.total_records || ''
        const totalRecordsHtml = total_records
          ? `<a class="blue-link" href="${localePath(
              `/companies/search/f/industry-${a.uri}-${a.id}/`
            )}">${total_records}</a>`
          : total_records
        return { ...a, html, total_records, total_records_html: totalRecordsHtml }
      })

    $util.sortByKey(items, 'name')

    const title = `${industry.name} industry — All ${industry.name} business activities`
    const description = `List of ${industry.name} business activities with the number of companies for each NAICS, ISIC industry code`
    const head = getEntityDirectoriesMeta({ $i18n: i18n, $route: route, title, description })

    const breadcrumbs = [
      {
        name: 'Companies',
        href: '/companies/search/'
      },
      {
        name: 'Industries',
        href: '/companies/directories/industries/'
      }
    ]

    if (parentIndustry)
      breadcrumbs.push({
        name: parentIndustry.name,
        href: localePath(
          `/companies/directories/industries/f/${parentIndustry.uri}-${parentIndustry.id}/`
        )
      })

    breadcrumbs.push(industry.name)
    const button = {
      href: `/companies/search/f/industry-${industry.uri}-${industry.id}/`,
      tooltip: `View companies in ${industry.name}`
    }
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
      breadcrumbs,
      button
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
