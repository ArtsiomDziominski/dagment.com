<!-- <template lang="pug">
.flex.column
  vRadioInput.mb-25(v-model="type" val="save") Save as new profile
  vInput.mb-25(
    v-model="name"
    :disabled="type === 'update'"
    placeholder="Enter new profile name..."
  )
  vRadioInput.mb-25(v-model="type" val="update") Update existing profile
  vSelect.mb-30(
    v-model="profile"
    :disabled="type === 'save'"
    :options="items"
    single
    placeholder="Select existing profile..."
  )
  .flex.j-between.mt-40
    vButton(theme="blue" size="1" @click="submit") Save
    vButton(theme="white" size="1" @click="$emit('close')") Cancel
</template> -->

<template lang="pug">
.flex.column
  ToggleButton(
    :onClickFirst="firstToggleBtnMethod"
    :onClickSecond="secondToggleBtnMethod"
    :labels=['Save as new', 'Update existing']
    :width=['135', '150']
    :tooltips=['Save as new table settings set', 'Update existing table settings set']
  ).mb-30
  md-outlined-text-field.mb-30(
    v-if="type === 'save'"
    :value="name"
    @input="name = $event.target.value"
    label="Enter new table settings set name"
    type="text"
  )
  vSelect.mb-30(
    v-if="type === 'update'"
    v-model="profile"
    :options="items"
    single
    placeholder="Select existing table settings set"
    @change="name = profile.name"
  )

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
  name: 'SaveTableSettings',
  components: {
    ToggleButton
  },
  data() {
    return {
      profile: null,
      items: [],
      name: '',
      type: 'save',
      isDefault: true
    }
  },
  async fetch() {
    const { pageName } = this.payload
    this.items = await this.$api('getTableViewSettings', {
      params: {
        page_type: pageName,
        arrays: 'id|page_type|table_style|name|is_default|columns'
      }
    })
      .then((res) => res.data || [])
      .catch(() => {})
  },
  computed: {
    ...mapState({
      payload: (state) => state.popup.payload
    })
  },
  methods: {
    submit() {
      const types = {
        save: this.saveNewProfile,
        update: this.updateProfile
      }
      const func = types[this.type]
      func()
    },
    saveNewProfile() {
      if (!this.name) return this.$setNotice('error', 'Set name')

      const { data, pageName, style } = this.payload
      this.$api('postTableViewSettings', {
        data: {
          page_type: pageName,
          table_style: style,
          name: this.name,
          is_default: this.isDefault,
          columns: data.map((a) => ({ column_id: a.id, name: a.name }))
        }
      })
        .then(() => {
          this.$setNotice('success', 'New profile added!')
          this.$emit('close')
        })
        .catch(() => {
          this.disabled = false
          this.$setNotice('error', 'Something went wrong!')
        })
    },
    updateProfile() {
      if (!this.profile) return this.$setNotice('error', 'Choose profile')

      const { data, style } = this.payload
      const profile = this.items.find((a) => a.id === this.profile)
      const { id, name } = profile
      this.$api('patchTableViewSettings', {
        id,
        data: {
          table_style: style,
          name,
          is_default: this.isDefault,
          columns: data.map((a) => ({ column_id: a.id, name: a.name }))
        }
      })
        .then(() => {
          this.$setNotice('success', 'Profile updated!')
          this.$emit('close')
        })
        .catch(() => {
          this.disabled = false
          this.$setNotice('error', 'Something went wrong!')
        })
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
