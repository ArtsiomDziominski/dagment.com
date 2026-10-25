<template lang="pug">
div
  .content-container.pb-0
    h1 Contacts
    .flex.gap-10.w-100
      vButton(v-tooltip="'New contact'" theme="blue" icon="add" @click="$setPopup('add-contact')") New contact
      vButton(
        v-tooltip="'Delete contact'"
        theme="white"
        icon="remove"
        :disabled="!selected.length"
        @click="$setPopup('remove', { type: 'contact', items: selected })"
      ) Delete
  .w-100.overflow-x-auto
    vTable(
      v-model="selected"
      selectType="simple"
      :items="contacts"
      renderType="contact"
      emptyMessage="No contacts added"
    )
</template>

<script>
export default {
  data() {
    return {
      selected: []
    }
  },
  computed: {
    contacts: ({ $store }) => $store.state.dashboard.contacts
  }
}
</script>
