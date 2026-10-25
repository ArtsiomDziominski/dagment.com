<template lang="pug">
.lists-type-component.flex
  Sidebar
  .grow.p-30.overflow-x-auto
    Breadcrumbs.mb-30(:list="breadcrumbs" mobile-menu-button)

    .bg-light-1.round-4
      .flex.gap-5.w-100.p-30.overflow-x-auto
        slot
        vButton(theme="white" icon="share" @click="$setPopup('share')") Share
        vSelect.ml-auto(
          v-tooltip="'Select sort order'"
          :value="sort"
          icon="sort"
          size="small"
          theme="white"
          placeholder="Sort"
          stable
          single
          :has-search-input="false"
          :options="sorts"
          @change="$emit('sort', $event)"
        )
      .w-100.overflow-x-auto
        vTable(:items="items" :headers="headers" :emptyMessage="emptyMessage")
</template>

<script>
import Sidebar from '@/components/global/sidebar/sidebar.vue'
import Breadcrumbs from '@/components/common/breadcrumbs.vue'

export default {
  name: 'EntityDirectories',
  components: {
    Sidebar,
    Breadcrumbs
  },
  props: {
    items: Array,
    headers: Array,
    sort: [String, Number],
    sorts: Array,
    breadcrumbs: Array,
    emptyMessage: String
  }
}
</script>
