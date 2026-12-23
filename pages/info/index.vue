<template lang="pug">
.info-page-component.flex.flex-1
  Sidebar(type="sticky" :has-navigation="false")
    .sidebar-col.bd-r
      .sticky-col.flex.column
        .sidebar-title Menu
        nuxt-link.sidebar-menu-item(
          v-for="(item, index) in parentTopics"
          :key="index"
          :to="localePath(item.href)"
          exact-active-class="active"
        ) {{ item.name }}

  .flex.column.p-30.flex-1.pb-100
    Breadcrumbs.mb-20(:list="['Knowledge base']")
    h2.fz-24.mb-20 How to research a company
    .flex.column.gap-24.mb-30.lh-24
      section
        h3.fz-18.mb-10 Start with the registered name
        p A trading name can belong to several businesses. Look for the legal name on an invoice or contract, including the suffix such as LLC or Inc. Use the place of registration to narrow the results.
        nuxt-link.color-blue-7(:to="localePath('/companies/search/')") Search the company database
      section
        h3.fz-18.mb-10 Check the match before saving it
        p Compare the registration number and jurisdiction with your source document. If a number is missing, compare the registration date and address. Two companies with the same name can have different owners and legal obligations.
        nuxt-link.color-blue-7(:to="localePath('/companies/lists/')") Open company lists
      section
        h3.fz-18.mb-10 Track a market over time
        p Choose a jurisdiction and the type of business you want to follow. Review each new match against your existing list before adding it as a new prospect.
        nuxt-link.color-blue-7(:to="localePath('/companies/monitoring/new/')") Monitor new companies
      section
        h3.fz-18.mb-10 Request a data export
        p Specify the countries, date range, fields and file format you need. Include the number of records and how often you want updates so the team can estimate the cost.
        nuxt-link.color-blue-7(:to="localePath('/info/pricing/')") Pricing and data requests
    .home-grid-container.mt-5.mb-80(v-if="parentTopics.length")
      HomeGridItem(
        v-for="(item, index) in parentTopics"
        :key="index"
        :config="item"
        :index="index"
        :localePath="localePath"
        :colors="[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 6, 13, 3, 14]"
      )
</template>

<script>
import Sidebar from '@/components/global/sidebar/sidebar.vue'
import Breadcrumbs from '@/components/common/breadcrumbs.vue'
import HomeGridItem from '@/components/pages/home/home-grid-item.vue'

export default {
  name: 'InfoIndexPage',
  components: {
    Sidebar,
    Breadcrumbs,
    HomeGridItem
  },
  async asyncData({ store }) {
    if (process.static && process.server) return { topics: [] }
    await store.dispatch('support/getSupportToken').catch(() => {})
    const topics = await store.dispatch('helpimi/getTopics').catch(() => [])
    return { topics: Array.isArray(topics) ? topics : [] }
  },
  computed: {
    parentTopics() {
      return this.topics.filter((topic) =>
        !topic.parent_topic && topic.href && this.$router.match(this.localePath(topic.href)).matched.length
      )
    }
  }
}
</script>
