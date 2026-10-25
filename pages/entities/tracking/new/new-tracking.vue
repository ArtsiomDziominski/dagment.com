<template lang="pug">
.flex
  Sidebar(type="sticky")
    TrackingSidebar(:sections="sections")

  .grow.overflow-x-auto
    .bg-light-1.rounded-2xl.overflow-hidden
      div.tabs-container.flex.pt-11
        md-tabs
          md-primary-tab.fz-15.pr-26.pl-20
            nuxt-link.flex.a-center.j-center.h-100(:to="'/companies/search/'" :title="'Search companies'") Companies
          md-primary-tab.fz-15.pr-26
            nuxt-link.flex.a-center.j-center.h-100(:to="'/connections/search/'" :title="'Search connections'") Connections
          md-primary-tab.fz-15.pr-26
            nuxt-link.flex.a-center.j-center.h-100(:to="'#'" :title="'Search transactions'") Transactions
          md-primary-tab.fz-15.pr-26
            nuxt-link.flex.a-center.j-center.h-100(:to="'#'" :title="'Search permits'") Permits
          md-primary-tab.fz-15.pr-26
            nuxt-link.flex.a-center.j-center.h-100(:to="'#'" :title="'Search real estate'") Real estate
        md-icon-button.tab-btn.mt-3.mb-3.ml-3.mr-10
          md-icon
            svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#373737")
              path(d="M240-400q-33 0-56.5-23.5T160-480q0-33 23.5-56.5T240-560q33 0 56.5 23.5T320-480q0 33-23.5 56.5T240-400Zm240 0q-33 0-56.5-23.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 33-23.5 56.5T480-400Zm240 0q-33 0-56.5-23.5T640-480q0-33 23.5-56.5T720-560q33 0 56.5 23.5T800-480q0 33-23.5 56.5T720-400Z")

      .flex.pt-20.pl-20.pb-14.pr-23.j-between.a-center
        h1.fz-25.fw-400.color-dark-5 Monitoring new companies
        md-filled-tonal-icon-button(
          @click="openSideSheet"
          v-tooltip="$store.state.isSidebarShow ? 'Hide filters' : 'Show filters'"
          :style="'--md-filled-tonal-icon-button-container-color: ' + ($store.state.isSidebarShow ? '#cfe5f8' : '#efefef')"
        )
          md-icon
            svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
              path(d="M120-240v-80h520v80H120Zm664-40L584-480l200-200 56 56-144 144 144 144-56 56ZM120-440v-80h400v80H120Zm0-200v-80h520v80H120Z")

      .flex.gap-9.w-100.pr-20.pl-20.pb-12
        //- nuxt-link(:to="localePath(`/companies/tracking/new/add/`)")
        nuxt-link(:to="localePath('')")
          md-filled-button(
            v-tooltip="'Add new monitoring'"
          )
            md-icon(slot="icon")
              svg(xmlns="http://www.w3.org/2000/svg" height="30px" viewBox="0 -960 960 960" width="30px" fill="currentColor")
                path(d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z")
            | Add new monitoring
        md-filled-tonal-icon-button(
          v-tooltip="'Start monitoring'"
          :disabled="!selected.length"
          @click="$toggleTrackStatus(selected, entityType, 'active')"
        )
          md-icon
            svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#373737")
              path(d="m380-300 280-180-280-180v360ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z")
        md-filled-tonal-icon-button(
          v-tooltip="'Pause monitoring'"
          :disabled="!selected.length"
          @click="$toggleTrackStatus(selected, entityType, 'inactive')"
        )
          md-icon
            svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#373737")
              path(d="M360-336h72v-288h-72v288Zm168 0h72v-288h-72v288ZM480.28-96Q401-96 331-126t-122.5-82.5Q156-261 126-330.96t-30-149.5Q96-560 126-629.5q30-69.5 82.5-122T330.96-834q69.96-30 149.5-30t149.04 30q69.5 30 122 82.5T834-629.28q30 69.73 30 149Q864-401 834-331t-82.5 122.5Q699-156 629.28-126q-69.73 30-149 30Zm-.28-72q130 0 221-91t91-221q0-130-91-221t-221-91q-130 0-221 91t-91 221q0 130 91 221t221 91Zm0-312Z")

      vTable.w-100.overflow-x-auto(
        v-model="selected"
        :items="items"
        :isLoading="isLoading"
        :entityType="entityType"
        :inactive="inactive"
        :page="page"
        :count="Number(table.count)"
        renderType="new_tracking"
        emptyMessage="No monitoring added"
        @changePage="getItems"
      )
</template>

<script>
import Breadcrumbs from '@/components/common/breadcrumbs.vue'
import Sidebar from '@/components/global/sidebar/sidebar.vue'
import TrackingSidebar from '@/components/global/sidebar/menu/tracking-sidebar.vue'
import trackingSections from '@/components/global/sidebar/menu/tracking-sidebar'
// getNewTracks

export default {
  name: 'NewTracking',
  components: {
    Breadcrumbs,
    Sidebar,
    TrackingSidebar
  },
  async asyncData({ store, $entity }) {
    const entityType = $entity().type
    await store
      .dispatch('tracking/getNewTracks', {
        params: {
          type: entityType,
          status: 'active,inactive'
        }
      })
      .catch(() => {})
    return {
      entityType,
      page: 1,
      table: {
        count: '50',
        sort: ''
      },
      isLoading: false,
      breadcrumbs: [
        {
          name: 'Companies',
          href: '/companies/search/'
        },
        'New companies'
      ],
      selected: [],
      counts: ['50', '100', '250', '500'],
      sorts: [
        {
          id: '+created_at',
          name: 'Created'
        },
        {
          id: '+name',
          name: 'Name'
        },
        {
          id: '+status',
          name: 'Status'
        }
      ],
      sections: trackingSections
    }
  },
  computed: {
    items: ({ $store, entityType }) => $store.state.tracking.new[entityType].items,
    inactive: ({ items }) => items.flatMap((a, index) => (a.status === 'inactive' ? [index] : []))
  },
  watch: {
    table: {
      deep: true,
      handler() {
        this.getItems(1)
      }
    }
  },
  methods: {
    openSideSheet() {
      this.$store.commit('toggleSidebar')
    },
    getItems(page) {
      this.isLoading = true
      this.$store
        .dispatch('tracking/getNewTracks', {
          params: {
            type: this.entityType,
            status: 'active,inactive',
            page,
            sort: this.table.sort,
            count: this.table.count
          }
        })
        .then(() => (this.page = page))
        .catch(() => {})
        .finally(() => (this.isLoading = false))
    }
  }
}
</script>

<style scoped>
md-tabs {
  width: max-content;
  @media (max-width: 768px) {
    width: 100%;
  }
}
md-tabs::part(divider) {
  display: none;
}
.tabs-container {
  position: relative;
}

.tabs-container::after {
  position: absolute;
  bottom: 0;
  left: 0;
  z-index: 1;
  width: 100%;
  height: 1px;
  background: #cac4d0;
  content: '';
}
h1 {
  letter-spacing: 0.8px;
  @media (max-width: 768px) {
    font-size: 23px;
  }
}
md-filled-button {
  --md-filled-button-icon-size: 24px;
}
md-icon-button.tab-btn {
  min-width: 40px;
  max-width: 40px;
  min-height: 40px;
}
</style>
