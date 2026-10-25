<template lang="pug">
.flex.column
  ToggleButton(
    :onClickFirst="firstToggleBtnMethod"
    :onClickSecond="secondToggleBtnMethod"
    :labels=['Add to existing list', 'Create a new list']
    :width=['168', '160']
    :tooltips=['Add to existing list', 'Create a new list']
  ).mb-30

  vSelect.mb-30(
    v-if="type === 'add'"
    v-model="watchlistID"
    :options="watchlists ? watchlists.filter((e) => e.status !== 'removed') : []"
    single
    placeholder="Select a list"
  )

  md-outlined-text-field.mb-30(
    v-if="type === 'create'"
    :value="name"
    @input="name = $event.target.value"
    placeholder="Name"
    type="text"
  )

  .flex.j-between
    .flex.shrink-0.gap-20
      md-filled-button(@click="save") Save
    .ml-30.mr-10
      md-text-button(@click="$emit('close')") Cancel
</template>

<script>
import { mapState } from 'vuex'

import ToggleButton from '@/components/common/toggleButton.vue'

export default {
  name: 'AddToWatchlistPopup',
  components: {
    ToggleButton
  },
  data() {
    return {
      watchlistID: '',
      tags: '',
      notes: '',
      type: 'add',
      name: ''
    }
  },
  async fetch() {
    await this.$store.dispatch('watchlists/getWatchlists')
  },
  computed: {
    ...mapState({
      payload: (state) => state.popup.payload
    }),
    watchlists() {
      return this.$store.state.watchlists.items[this.$entity().type].items
    }
  },
  methods: {
    add() {
      if (!this.watchlistID) {
        return
      }
      const entity = this.$entity()

      this.$api('postWatchlistObjects', {
        id: this.watchlistID,
        data: this.payload.map((e) => {
          return {
            type: entity.type,
            object_id: entity.getID(e),
            notes: this.notes,
            tags: this.tags.split(',').map((e) => {
              return {
                name: e
              }
            })
          }
        })
      })
        .then(() => {
          this.$setNotice(
            'success',
            `Successfully added ${entity.pluralize(this.payload.length > 1)} to list`
          )
          this.$emit('close')
        })
        .catch(() => {
          this.$setNotice('error', 'Something went wrong!')
        })
    },
    create() {
      if (!this.name) {
        return
      }
      this.$api('postWatchlists', {
        data: {
          type: this.$entity().type,
          name: this.name,
          description: this.description
        }
      })
        .then((res) => {
          this.watchlistID = res.data.id
          this.add()
        })
        .finally(() => this.$emit('close'))
    },
    save() {
      if (this.type === 'add') {
        this.add()
      }
      if (this.type === 'create') {
        this.create()
      }
    },
    firstToggleBtnMethod() {
      this.type = 'add'
    },
    secondToggleBtnMethod() {
      this.type = 'create'
    }
  }
}
</script>
