<template lang="pug">
  .nuxt-app
    Header
    main.nuxt-section.flex
      nuxt.grid.cols-3-layout.grow
    Footer(v-if="hasFooter")
    NavigationBar
    CookiesNotify
    Popup
    Notice
    client-only
      PortalTarget(name="portal" :style="{ 'z-index': 99 }")
      PortalTarget(name="select" :style="{ 'z-index': 2000 }")
      PortalTarget(name="details" :style="{ 'z-index': 1000 }")
  </template>

<script>
import { mapState } from 'vuex'
import Header from '@/components/global/header/header.vue'
import Footer from '@/components/global/footer.vue'
import CookiesNotify from '@/components/global/cookie-notify.vue'
import Popup from '@/components/global/popup/popup.vue'
import Notice from '@/components/global/notice.vue'
import NavigationBar from '@/components/global/navigationBar/navigationBar.vue'
import initClient from '@/helpers/init-client/init-client'
import storeUnoEntity from '@/helpers/init-client/store-uno-entity'

export default {
  name: 'LoginLayout',
  components: {
    NavigationBar,
    Header,
    Footer,
    CookiesNotify,
    Popup,
    Notice
  },
  head() {
    return this.meta
  },
  computed: {
    ...mapState({
      storedEntities: (state) => state.uno.storedEntities
    }),
    hasFooter: ({ $route }) => !$route.name?.includes('/account/'),
    meta: ({ $getMeta, $route }) => $getMeta($route),
    isHomePage: ({ getRouteBaseName }) => getRouteBaseName() === '/'
  },
  watch: {
    storedEntities() {
      storeUnoEntity({
        $cookie: this.$cookie,
        $ls: this.$ls,
        $store: this.$store,
        $siteConfig: this.$siteConfig
      })
    }
  },
  mounted() {
    initClient({
      $api: this.$api,
      $ls: this.$ls,
      $store: this.$store,
      $cookie: this.$cookie,
      $entities: this.$entities
    })
    this.$store.dispatch('dashboard/getProducts').catch(() => {})
  }
}
</script>
