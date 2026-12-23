<template lang="pug">
.info-page-component.flex.flex-1
  Sidebar(:has-navigation="false")
    .sidebar-col.bd-r
      .sidebar-title Menu
      .sidebar-menu-item.active Contacts
      nuxt-link.sidebar-menu-item(:to="localePath('/info/')") Knowledge base

  .flex.column.flex-1
    Breadcrumbs.p-30(:list="['Contacts']")

    .home-grid-container.px-30
      .home-grid-item-component.theme-1
        vIcon.mb-20(name="location_on" size="32")
        .name.fw-700 Dagment Corporation
        .text.mb-0 United States, Delaware
      a.home-grid-item-component.c-pointer.theme-2(href="mailto:info@dagment.com")
        vIcon.mb-20(name="mail" size="32")
        .name.fw-700 E-mail
        .text.mb-0 info@dagment.com
      nuxt-link.home-grid-item-component.c-pointer.theme-3(
        :to="localePath(user ? '/dashboard/support/' : '/account/login/?query=/dashboard/support/')"
      )
        vIcon.mb-20(name="contact_support" size="32")
        .name.fw-700 Support
        .text.mb-0 Send request
</template>

<script>
import { mapState } from 'vuex'

import Sidebar from '@/components/global/sidebar/sidebar.vue'
import Breadcrumbs from '@/components/common/breadcrumbs.vue'
import HomeGridItem from '@/components/pages/home/home-grid-item.vue'

export default {
  name: 'InfoContactUs',
  components: {
    Sidebar,
    Breadcrumbs,
    HomeGridItem
  },
  async asyncData({ store }) {
    if (process.static && process.server) return
    await store.dispatch('support/getSupportToken').catch(() => {})
  },
  computed: {
    ...mapState({
      user: (state) => state.auth.user
    })
  }
}
</script>
