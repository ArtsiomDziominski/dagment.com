<template lang="pug">
.flex.column
  vSelect.mb-30(v-model="profile" :options="items" single placeholder="Select export settings set")
  .flex.j-between
    .flex.shrink-0.gap-20
      md-filled-button(@click="load") Save
    .ml-30.mr-10
      md-text-button(@click="$emit('close')") Cancel
</template>

<script>
import { mapState } from 'vuex'

export default {
  name: 'LoadExportSettings',
  data() {
    return {
      profile: null,
      items: [],
      name: '',
      isDefault: true
    }
  },
  async fetch() {
    this.items = await this.$api('getExportViewSettings', {
      params: {
        page_type: this.pageName,
        arrays: 'id|page_type|table_style,name|is_default|columns'
      }
    })
      .then((res) => res.data || [])
      .catch(() => {})
  },
  computed: {
    ...mapState({
      pageName: (state) => state.popup.payload
    })
  },
  methods: {
    load() {
      if (!this.profile) return this.$setNotice('error', 'Choose profile')

      const { columns } = this.items.find((a) => a.id === this.profile)
      const headers = columns.map(({ column_id, name }) => ({ name, id: column_id }))

      this.$store.commit('setExportSettings', headers)

      this.$emit('close')
    }
  }
}
</script>
