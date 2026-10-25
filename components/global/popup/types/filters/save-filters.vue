<template lang="pug">
.flex.column
  ToggleButton(
    :onClickFirst="firstToggleBtnMethod"
    :onClickSecond="secondToggleBtnMethod"
    :labels=['Save as new', 'Update existing']
    :width=['135', '150']
    :tooltips=['Save as new filter set', 'Update existing filter set']
  ).mb-30
  //- vRadioInput.mb-25(v-model="type" val="save") Save as new profile
  //- vInput.mb-25(
  //-   v-if="type === 'save'"
  //-   v-model="name"
  //-   placeholder="Enter new filter set name"
  //- )
  md-outlined-text-field.mb-30(
    v-if="type === 'save'"
    :value="name"
    @input="name = $event.target.value"
    label="Enter new filter set name"
    type="text"
  )

  //- vRadioInput.mb-25(v-model="type" val="update" :disabled="!items.length") Update existing profile
  vSelect.mb-30(
    v-if="type === 'update'"
    v-model="profileId"
    :options="items"
    single
    placeholder="Select existing filter set"
    @change="existingProfileName = profile.name"
  )
  //- vInput.mb-30(v-model="existingProfileName" placeholder="Profile name..." :disabled="!profile")

  .flex.j-between
    .flex.shrink-0.gap-20
      md-filled-button(@click="submit") Save
    .ml-30.mr-10
      md-text-button(@click="$emit('close')") Cancel
</template>

<script>
import { mapState } from 'vuex'

import ToggleButton from '@/components/common/toggleButton.vue'

export default {
  name: 'SaveFilters',
  components: {
    ToggleButton
  },
  data() {
    return {
      type: 'save',
      name: '',
      items: [],
      profileId: null,
      existingProfileName: ''
    }
  },
  async fetch() {
    this.items = await this.$api('getSavedSearches', {
      params: {
        types: this.entityType
      }
    })
      .then((res) => res.data || [])
      .catch(() => {})
  },
  computed: {
    ...mapState({
      payload: (state) => state.popup.payload
    }),
    entityType: ({ $entity }) => $entity().type,
    profile: ({ profileId, items }) =>
      profileId === null ? null : items.find((a) => a.id === profileId)
  },
  methods: {
    submit() {
      const types = {
        save: this.saveAsNewProfile,
        update: this.updateExistingProfile
      }
      const func = types[this.type]
      func(this.payload)
    },
    saveAsNewProfile(parameters) {
      if (!this.name) {
        return this.$setNotice('error', 'Add filter name')
      }
      this.$api('postSavedSearches', {
        data: {
          type: this.entityType,
          name: this.name,
          parameters
        }
      })
        .then(() => this.$setNotice('success', 'New filter added!'), this.$emit('close'))
        .catch(() => this.$setNotice('error', 'Something went wrong'))
    },
    updateExistingProfile(parameters) {
      if (!this.profile) {
        return this.$setNotice('error', 'Choose profile')
      }
      this.$api('patchSavedSearches', {
        id: this.profileId,
        data: {
          name: this.existingProfileName,
          parameters
        }
      })
        .then(() => this.$setNotice('success', 'Filter updated!'), this.$emit('close'))
        .catch(() => this.$setNotice('error', 'Something went wrong'))
    },
    firstToggleBtnMethod() {
      this.type = 'save'
    },
    secondToggleBtnMethod() {
      this.type = 'update'
    }
  }
}
</script>
