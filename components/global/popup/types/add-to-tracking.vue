<template lang="pug">
.add-to-tracking-popup-component.flex.column
  h4.mb-10 Settings
  .flex.f-wrap.mb-20
    .flex.a-center.gap-10.mb-10.mr-10(v-for="(item, index) in settings" :key="index")
      vCheckbox.checkbox(v-model="item.value")
      .flex.a-center.fz-14
        | {{ item.name }}
  h4.mb-10 Monitoring {{ items && items.length && items.length > 1 ? 'targets' : 'target' }}

  .list.mb-20
    .item.flex.a-center.j-between(v-for="(item, index) in items" :key="index")
      nuxt-link.mr-10(:to="localePath($entity().profileHref(item))" target="_blank") {{ getProfileName(item) }}
      .rect-buttons
        vButton.btn(v-tooltip="'Remove'" theme="white" icon="delete" @click="remove")

  .flex.j-between.mt-40
    vButton(theme="blue" size="1" @click="submit") Add to tracking
    vButton(theme="white" size="1" @click="$emit('close')") Cancel
</template>

<script>
import settings from '@/helpers/data/existing-tracking'
import memberUtil from '@/helpers/logic/util/member'

export default {
  name: 'AddToTrackingPopupComponent',
  data() {
    return {
      disabled: false,
      settings: null,
      items: []
    }
  },
  computed: {
    payload: ({ $store }) => $store.state.popup.payload,
    entityType: ({ $entity }) => $entity().type
  },
  created() {
    this.settings = settings[this.entityType].map((e) => ({ ...e, value: true }))
    this.items = [...this.payload]
  },
  methods: {
    remove(index) {
      this.items = this.items.filter((e, idx) => idx !== index)
      if (this.items.length === 0) {
        this.$emit('close')
      }
    },
    getProfileName(item) {
      const funcs = {
        legal_entity: (a) => a.legal_entities.name,
        member: (a) => memberUtil.getName(a)
      }
      return funcs[this.entityType](item)
    },
    submit() {
      if (this.disabled) return

      this.disabled = true
      this.$api('postExistingTrackings', {
        data: this.items.map((e) => ({
          type: this.entityType,
          object_id: this.$entity().getID(e),
          settings: Object.fromEntries(new Map(this.settings.map((e) => [e.field, e.value])))
        }))
      })
        .then(() => {
          this.$setNotice('success', 'Tracking has been successfully added!')
          setTimeout(() => {
            this.$emit('close')
          }, 1000)
        })
        .catch(() => {
          this.disabled = false
          this.$setNotice('error', 'Something went wrong!')
        })
    }
  }
}
</script>
