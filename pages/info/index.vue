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
    h2.fz-24.mb-30 Knowledge base
    .home-grid-container.mt-5.mb-80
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
    await store.dispatch('support/getSupportToken').catch(() => {})
    const topics = await store.dispatch('helpimi/getTopics').catch(() => {})
    return { topics }
  },
  computed: {
    parentTopics: ({ topics }) => topics.filter((a) => !a.parent_topic)
  }
}
</script>
