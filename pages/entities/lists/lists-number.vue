<template lang="pug">
.flex
  Sidebar

  .grow.overflow-x-auto
    .bg-light-1.rounded-2xl.overflow-hidden
      Breadcrumbs.mb-10(:list="breadcrumbs" :hasButton="false")
        //- nuxt-link(:to="localePath('/companies/lists/')")
        //-   md-icon-button
        //-     md-icon
        //-       svg(xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="currentColor")
        //-         path(d="m330-444 201 201-51 51-288-288 288-288 51 51-201 201h438v72H330Z")
        //- h1.fz-25.fw-400.color-dark-5 {{ watchlist.name }}
      .flex.a-center.j-between.w-100.px-20.pb-5
        md-icon-button(v-tooltip="'Delete records'" @click="remove")
          md-icon
            svg(xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="currentColor")
              path(d="M312-144q-29.7 0-50.85-21.15Q240-186.3 240-216v-480h-48v-72h192v-48h192v48h192v72h-48v479.57Q720-186 698.85-165T648-144H312Zm336-552H312v480h336v-480ZM384-288h72v-336h-72v336Zm120 0h72v-336h-72v336ZM312-696v480-480Z")
        //- vButton(
        //-   v-tooltip="'Track changes'"
        //-   theme="white"
        //-   icon="track_changes"
        //-   :disabled="!selected.length"
        //-   @click="$setPopup('add-to-tracking', selected)"
        //- ) Track changes
        //- vButton(
        //-   v-tooltip="'Add to list'"
        //-   theme="white"
        //-   icon="bookmark_add"
        //-   :disabled="!selected.length"
        //-   @click="$setPopup('add-to-watchlist', selected)"
        //- ) Add to list
        //- vButton(
        //-   v-tooltip="'Export'"
        //-   :to="localePath('/companies/export/')"
        //-   theme="white"
        //-   icon="download"
        //-   :disabled="!selected.length"
        //- ) Export
        //- ComparisonSelect.mr-auto(:disabled="!selected.length" @addToComparison="addToComparison")
        vSelect.ml-30(
          v-tooltip="'Select records to show'"
          v-model="table.count"
          size="small"
          theme="white"
          stable
          :single="true"
          :hasSearchInput="false"
          :options="counts"
          placeholder="Number of records"
          @change="getItems(1)"
        )
        //- vSelect(
        //-   v-tooltip="'Select sort order'"
        //-   v-model="sort"
        //-   icon="sort"
        //-   size="small"
        //-   theme="white"
        //-   stable
        //-   single
        //-   :options="sorts"
        //-   @change=""
        //- )
      vTable.w-100.overflow-x-auto(
        v-model="selected"
        :items="objects"
        :entityType="entityType"
        renderType="watchlist_object"
        emptyMessage="No companies added"
        @selectForm="selectForm = $event"
        :page="page"
        :count="Number(table.count)"
        :isLoading="isLoading"
        @changePage="getItems"
      )
</template>

<script>
import Breadcrumbs from '@/components/common/breadcrumbs.vue'
import ComparisonSelect from '@/components/pages/comparison/comparison-select.vue'
import Sidebar from '@/components/global/sidebar/sidebar.vue'

export default {
  name: 'EntitiesListsNumber',
  components: {
    Breadcrumbs,
    ComparisonSelect,
    Sidebar
  },
  beforeRouteLeave(to, from, next) {
    this.$setTemporal({
      type: this.selectForm.type,
      count: this.selectForm.count,
      items: this.selected.length ? this.selected : this.objects
    })
    next()
  },
  scrollToTop: true,
  async asyncData({ store, params, $entity, redirect, localePath }) {
    const entity = $entity()
    await store.dispatch('watchlists/getWatchlistsFilters').catch(() => {})
    const watchlists = await store.dispatch('watchlists/getWatchlists').catch(() => {})
    const watchlist = watchlists?.find((e) => Number(e.number) === Number(params.number))

    if (!watchlist) redirect(localePath('/companies/lists/'))

    await store
      .dispatch('watchlists/getObjects', {
        id: watchlist.id,
        params: {
          type: entity.type,
          page: 1,
          count: 25
        }
      })
      .catch(() => {})

    return {
      page: 1,
      table: {
        count: '25',
        sort: ''
      },
      isLoading: false,
      watchlist,
      selected: [],
      entityType: entity.type,
      breadcrumbs: [
        {
          name: 'Companies',
          title: 'Search companies',
          href: '/companies/search/'
        },
        {
          name: 'Lists',
          title: 'View company lists',
          href: '/companies/lists/'
        },
        watchlist.name
      ],
      selectForm: { type: null, count: 50 },
      sort: '+created_at',
      counts: ['25', '50', '100'],
      sorts: [
        {
          id: '+total_objects',
          name: 'Records'
        },
        {
          id: '+created_at',
          name: 'Created'
        }
      ],
      listId: watchlist.id
    }
  },
  head() {
    const { name, total_objects } = this.watchlist
    const title = `${name} — ${total_objects} companies`
    // const description = `View ${total_objects} companies in the ${name} list`
    const link = `${this.$siteConfig.SITE_URL}${this.$route.path}`
    const { locale } = this.$i18n

    return {
      title,
      link: [
        { hid: 'rel:canonical', rel: 'canonical', href: link },
        { hid: 'rel:alternate', rel: 'alternate', hreflang: locale, href: link }
      ],
      meta: [
        { hid: 'og:title', name: 'og:title', content: title },
        { hid: 'description', name: 'description', content: '' },
        { hid: 'og:description', name: 'og:description', content: '' },
        { hid: 'og:url', name: 'og:url', content: link },
        { name: 'robots', content: 'noindex' }
      ]
    }
  },
  computed: {
    objects: ({ $store }) => $store.state.watchlists.objects
  },
  methods: {
    getItems(page) {
      this.isLoading = true
      this.$store
        .dispatch('watchlists/getObjects', {
          id: this.listId,
          params: {
            type: this.entityType,
            page,
            count: this.table.count
          }
        })
        .then(() => (this.page = page))
        .catch(() => {})
        .finally(() => (this.isLoading = false))
    },
    addToComparison() {
      const entity = this.$entities[this.entityType]

      this.$store.commit(
        'comparison/addItems',
        this.selected.map((a) => entity.getID(a))
      )
    },
    remove() {
      if (!this.selected.length) return

      this.$setPopup('remove', {
        type: 'watchlist_object',
        items: this.selected
      })
    }
  }
}
</script>

<style scoped>
h1 {
  letter-spacing: 0.8px;
  @media (max-width: 768px) {
    font-size: 23px;
  }
}
</style>
