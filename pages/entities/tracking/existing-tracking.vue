<template lang="pug">
.flex
  Sidebar

  .grow.p-30.overflow-x-auto
    Breadcrumbs.mb-30(:list="breadcrumbs" mobile-menu-button)

    .bg-light-1.round-4
      .flex.gap-5.w-100.p-30.overflow-x-auto
        vButton(
          v-tooltip="'Activate selected monitoring'"
          theme="white"
          icon="play_arrow"
          :disabled="!selected.length"
          @click="$toggleTrackStatus(selected, entityType, 'active')"
        ) Activate
        vButton.mr-auto(
          v-tooltip="'Pause selected monitoring'"
          theme="white"
          icon="pause"
          :disabled="!selected.length"
          @click="$toggleTrackStatus(selected, entityType, 'inactive')"
        ) Pause
        vSelect(
          v-tooltip="'Select records to show'"
          v-model="table.count"
          size="small"
          theme="white"
          stable
          single
          :options="counts"
          @change=""
        )
        vSelect.ml-5(
          v-tooltip="'Select sort order'"
          v-model="table.sort"
          icon="sort"
          size="small"
          theme="white"
          placeholder="Sort"
          stable
          single
          :options="sorts"
        )

      vTable.w-100.overflow-x-auto(
        v-model="selected"
        :items="items"
        :isLoading="isLoading"
        :entityType="entityType"
        :page="page"
        :count="Number(table.count)"
        renderType="existing_tracking"
        emptyMessage="No objects added"
        @changePage="getItems"
        @selectForm="selectForm = $event"
      )
</template>

<script>
import Sidebar from '@/components/global/sidebar/sidebar.vue'
import Breadcrumbs from '@/components/common/breadcrumbs.vue'

export default {
  name: 'ExistingTracking',
  components: {
    Breadcrumbs,
    Sidebar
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
    await Promise.all([
      store.dispatch('tracking/getExistingTrackingsFilters').catch(() => {}),
      store.dispatch('tracking/getExistingTrackings', {
        params: {
          type: entityType,
          status: 'active,inactive'
        }
      })
    ])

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
      ]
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
