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

        .flex.pt-20.pl-20.pb-14.pr-23.j-between.a-center
          h1.fz-25.fw-400.color-dark-5 New company monitoring reports
          md-filled-tonal-icon-button(
            @click="openSideSheet"
            v-tooltip="$store.state.isSidebarShow ? 'Hide filters' : 'Show filters'"
            :style="'--md-filled-tonal-icon-button-container-color: ' + ($store.state.isSidebarShow ? '#cfe5f8' : '#efefef')"
          )
            md-icon
              svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
                path(d="M120-240v-80h520v80H120Zm664-40L584-480l200-200 56 56-144 144 144 144-56 56ZM120-440v-80h400v80H120Zm0-200v-80h520v80H120Z")

        .flex.gap-9.w-100.pr-20.pl-20.pb-12
          md-outlined-button(
            v-tooltip="'Mark all monitoring reports as read'"
          )
            md-icon(slot="icon")
              svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
                path(d="M293-288 100-482l50-50 143 142 51 51-51 51Zm204 0L303-482l51-51 143 143 324-324 51 51-375 375Zm0-203-51-51 172-172 51 51-172 172Z")
            | Mark all as read

        vTable.w-100.overflow-x-auto(
          :items="items"
          :isLoading="isLoading"
          :entityType="entityType"
          :page="page"
          :count="Number(table.count)"
          renderType="existing_tracking"
          emptyMessage="No monitoring added"
          @changePage="getItems"
          @selectForm="selectForm = $event"
        )
        //- vTable.w-100.overflow-x-auto(
        //-   v-model="selected"
        //-   :items="items"
        //-   :isLoading="isLoading"
        //-   :entityType="entityType"
        //-   :page="page"
        //-   :count="Number(table.count)"
        //-   renderType="existing_tracking"
        //-   emptyMessage="No tracking added"
        //-   @changePage="getItems"
        //-   @selectForm="selectForm = $event"
        //- )
  </template>

<script>
import Breadcrumbs from '@/components/common/breadcrumbs.vue'
import Sidebar from '@/components/global/sidebar/sidebar.vue'
import TrackingSidebar from '@/components/global/sidebar/menu/tracking-sidebar.vue'
import trackingSections from '@/components/global/sidebar/menu/tracking-sidebar'

export default {
  name: 'TrackingUpdatesReports',
  components: {
    Breadcrumbs,
    Sidebar,
    TrackingSidebar
  },
  beforeRouteLeave(to, from, next) {
    this.$setTemporal({
      type: this.selectForm.type,
      count: this.selectForm.count,
      items: this.selected.length ? this.selected : this.items
    })
    next()
  },
  async asyncData({ store, $entity }) {
    const entityType = $entity().type
    // await Promise.all([
    //   store.dispatch('tracking/getExistingTrackingsFilters').catch(() => {}),
    //   store.dispatch('tracking/getExistingTrackings', {
    //     params: {
    //       type: entityType,
    //       status: 'active,inactive'
    //     }
    //   })
    // ])

    return {
      breadcrumbs: [
        {
          name: 'Companies',
          href: '/companies/search/'
        },
        'Existing companies'
      ],
      entityType,
      selectForm: { type: null, count: 50 },
      page: 1,
      table: {
        count: '50',
        sort: ''
      },
      isLoading: false,
      selected: [],
      counts: ['50', '100', '250', '500'],
      sorts: [
        {
          id: '+le_le_identification_numbers',
          name: 'Company number'
        },
        {
          id: '+le_le_registry_location_names',
          name: 'Jurisdiction'
        },
        {
          id: '+le_le_names[type=][is_current=]',
          name: 'Legal name'
        },
        {
          id: '+le_le_dates_full[type=legal_entity_registration_actual][is_current=]',
          name: 'Registration date'
        },
        {
          id: '+le_le_status_names[is_current=]',
          name: 'Status'
        }
      ],
      sections: trackingSections
    }
  },
  computed: {
    items: ({ $store, entityType }) => $store.state.tracking.existing[entityType].items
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
        .dispatch('tracking/getExistingTrackings', {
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
md-outlined-button {
  --md-outlined-button-label-text-color: var(--color-gray-5);
  --md-outlined-button-hover-label-text-color: var(--color-gray-5);
  --md-outlined-button-pressed-label-text-color: var(--color-gray-5);
  --md-outlined-button-focus-label-text-color: var(--color-gray-5);
  --md-outlined-button-icon-color: var(--color-gray-5);
  --md-outlined-button-hover-icon-color: var(--color-gray-5);
  --md-outlined-button-pressed-icon-color: var(--color-gray-5);
  --md-outlined-button-focus-icon-color: var(--color-gray-5);
}
</style>
