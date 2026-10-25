<script>
export default {
  name: 'CancelSubscriptionPopup',
  computed: {
    payload: ({ $store }) => $store.state.popup.payload
  },
  methods: {
    cancel() {
      this.$api('postCancelSubscription').catch(() => {})
    }
  }
}
</script>

<template lang="pug">
.flex.column
  .mb-23.lh-22 You are going to cancel active subscription. This action cannot be undone.
  .flex.j-between
    .flex.shrink-0.gap-20
      md-filled-button.cancel(@click="cancel") Confirm cancellation
    .ml-30.mr-10
      md-text-button(@click="$emit('close')") Cancel
</template>

<style scope>
md-filled-button.cancel {
  --md-filled-button-container-color: #b93030;
}
</style>
