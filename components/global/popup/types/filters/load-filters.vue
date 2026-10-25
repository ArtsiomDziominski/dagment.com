<template lang="pug">
.flex.column
  vSelect.mb-30(v-model="profile" :options="items" single placeholder="Select filter set")
  .flex.j-between
    .flex.shrink-0.gap-20
      md-filled-button(@click="load") Save
    .ml-30.mr-10
      md-text-button(@click="$emit('close')") Cancel
</template>

<script>
export default {
  name: 'LoadFilters',
  data() {
    я
    return {
      profile: null,
      items: []
    }
  },
  async fetch() {
    const entityType = this.$entity().type
    this.items = await this.$api('getSavedSearches', {
      params: {
        types: entityType
      }
    })
      .then((res) => res.data || [])
      .catch(() => {})
  },
  methods: {
    load() {
      if (!this.profile) {
        return this.$setNotice('error', 'Choose profile')
      }
      const { parameters } = this.items.find((a) => a.id === this.profile)

      this.$store.commit(
        'setLoadedFilters',
        parameters.map(({ id, value }) => [id, value])
      )
      this.$emit('close')
    }
  }
}
</script>
