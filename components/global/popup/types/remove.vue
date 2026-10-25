<template lang="pug">
.flex.column
  .mb-23.lh-22 You are going to delete selected records. Are you sure?
  .flex.j-between
    .flex.shrink-0.gap-20
      md-filled-button.cancel(@click="remove") Delete
    .ml-30.mr-10
      md-text-button(@click="$emit('close')") Cancel
</template>

<script>
import { mapState } from 'vuex'

export default {
  name: 'RemovePopup',
  computed: {
    ...mapState({
      payload: (state) => state.popup.payload
    })
  },
  methods: {
    close() {
      this.$emit('close')
    },
    remove() {
      const { type, items, entityType } = this.payload
      if (!type) return

      const configs = {
        watchlist: ['deleteWatchlists', () => this.$store.dispatch('watchlists/getWatchlists')],
        watchlist_object: [
          'deleteWatchlistObjects',
          () => {
            this.$store.dispatch('watchlists/getObjects', {
              id: this.$store.state.watchlists.items[this.$entity().type].items.find(
                (e) => String(e.number) === String(this.$route.params.number)
              ).id,
              params: {
                type: this.$entity().type
              }
            })
          }
        ],
        contact: ['deleteContacts', () => this.$store.dispatch('dashboard/getContacts')],
        existing_tracking: [
          'deleteExistingTrackings',
          () => {
            this.$store.dispatch('tracking/getExistingTrackings', {
              params: {
                status: 'active,inactive',
                type: entityType
              }
            })
          }
        ],
        new_tracking: [
          'deleteNewTrackings',
          () => {
            this.$store.dispatch('tracking/getNewTracks', {
              params: {
                status: 'active,inactive',
                type: entityType
              }
            })
          }
        ]
      }
      const [endpoint, callback] = configs[type]

      this.$api(endpoint, {
        data: {
          data: items.map((e) => e.id)
        }
      })
        .then(() => {
          callback()
          this.$emit('close')
        })
        .catch(() => this.$setNotice('error', 'Something went wrong!'))
    }
  }
}
</script>

<style scope>
md-filled-button.cancel {
  --md-filled-button-container-color: #b93030;
}
</style>
