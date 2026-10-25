<template lang="pug">
.flex.column
  md-outlined-text-field.mb-25(
    :value="name"
    @input="name = $event.target.value"
    placeholder="Name"
    type="text"
  )
  vTextArea.mb-30(v-model="description" :rows="3" placeholder="Description")
  .flex.j-between
    .flex.shrink-0.gap-20
      md-filled-button(@click="add") Add
    .ml-30.mr-10
      md-text-button(@click="$emit('close')") Cancel
</template>

<script>
import { mapState } from 'vuex'

export default {
  name: 'AddNewWatchlistPopup',
  data() {
    return {
      name: '',
      description: ''
    }
  },
  computed: {
    ...mapState({
      payload: (state) => state.popup.payload
    })
  },
  methods: {
    add() {
      if (!this.name) {
        return
      }

      this.$api('postWatchlists', {
        data: {
          type: this.payload || this.$entity().type,
          name: this.name,
          description: this.description
        }
      })
        .then(() => {
          this.$store.dispatch('watchlists/getWatchlists')
        })
        .finally(() => this.$emit('close'))
    }
  }
}
</script>
