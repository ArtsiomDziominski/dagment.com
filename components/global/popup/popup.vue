<template lang="pug">
transition(name="fade")
  .popup-component(v-if="popup" :class="popup.type") {{title}}
    .overlay(@click="close")
    .window.flex.column(ref="window")
      .container
        .flex.j-between.a-center.mb-13.title-container
          .title.color-dark-5 {{ title }}
          md-icon-button(@click="close")
            md-icon
              svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
                path(d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z")
        component(:is="popup.type" @close="close")
</template>

<script>
import { disableBodyScroll, clearAllBodyScrollLocks } from 'body-scroll-lock'

import signInToProceed from './types/sign-in-to-proceed'

import addTracking from './types/add-tracking'
import addToTracking from './types/add-to-tracking'
import editTracking from './types/edit-tracking'
import addNewWatchlist from './types/watchlists/add-new-watchlist'
import addToWatchlist from './types/watchlists/add-to-watchlist'
import editWatchlist from './types/watchlists/edit-watchlist'

import addContact from './types/dashboard/add-contact.vue'
import addSupportTicket from './types/dashboard/add-support-topic'

import CancelSubscription from './types/dashboard/cancel-subscription.vue'
import PurchaseConfirmation from './types/dashboard/purchase-confirmation.vue'

import payment from './types/payment'
import share from './types/share'
import remove from './types/remove'
import saveTableSettings from './types/save-table-settings.vue'
import loadTableSettings from './types/load-table-settings.vue'
import saveExportSettings from './types/save-export-settings.vue'
import loadExportSettings from './types/load-export-settings.vue'
import saveFilters from './types/filters/save-filters.vue'
import loadFilters from './types/filters/load-filters.vue'

import unlockConfirmation from './types/unlock-confirmation.vue'
import datasetFilters from './types/dataset-filters.vue'

// import signUp from './types/auth/sign-up'
// import signIn from './types/auth/sign-in'
// import forgotPassword from './types/auth/forgot-password'
// import editColumns from './types/edit-columns'
// import exportCsv from './types/export-csv'
// import products from './types/products'

export default {
  name: 'Popup',
  components: {
    share,
    remove,
    payment,
    addContact,
    editTracking,
    addToTracking,
    editWatchlist,
    addToWatchlist,
    addNewWatchlist,
    signInToProceed,
    addSupportTicket,
    saveTableSettings,
    loadTableSettings,
    saveExportSettings,
    loadExportSettings,
    saveFilters,
    loadFilters,
    CancelSubscription,
    PurchaseConfirmation,
    unlockConfirmation,
    addTracking,
    datasetFilters
    // signIn,
    // signUp,
    // forgotPassword,
    // editColumns,
    // exportCsv,
    // products,
  },
  data() {
    return {
      titles: {
        remove: 'Delete',
        'sign-in-to-proceed': 'Log in to continue',
        'add-new-watchlist': 'Add new list',
        'edit-watchlist': 'Edit list',
        'edit-tracking': 'Edit monitoring',
        'add-to-watchlist': 'Add to list',
        'add-contact': 'Add new contact',
        'add-support-ticket': 'Support',
        'save-table-settings': 'Save table settings',
        'load-table-settings': 'Load table settings',
        'save-filters': 'Save filters',
        'load-filters': 'Load filters',
        'save-export-settings': 'Save export settings',
        'load-export-settings': 'Load export settings',
        'purchase-confirmation': 'Purchase confirmation',
        'cancel-subscription': 'Cancel subscription',
        'unlock-confirmation': 'Unlock confirmation',
        'add-tracking': 'Add monitoring'

        // 'sign-up': 'Sign Up',
        // 'sign-in': 'Sign In',
        // 'forgot-password': '',
        // products: 'Our products',
        // 'edit-columns': 'Edit columns',
        // 'export-csv': 'Download to CSV',
      }
    }
  },
  computed: {
    popup: ({ $store }) => $store.state.popup,
    title() {
      const payload = this.popup.payload
      const types = {
        payment: () => payload.title,
        'dataset-filters': () => payload.title,
        'add-to-tracking': () =>
          `Add ${this.$entity()
            .pluralize(payload.length > 1)
            .toLowerCase()} to tracking`,
        share: () => `Share ${this.$entity().pluralize()}`
      }
      const func = types[this.popup.type]

      if (func) return func()
      return this.titles[this.popup.type]
    }
  },
  watch: {
    popup(val) {
      if (val)
        setTimeout(() => {
          disableBodyScroll(this.$refs.window)
        }, 0)
    },
    $route() {
      this.close()
    }
  },
  methods: {
    close() {
      clearAllBodyScrollLocks()
      this.$setPopup(null)
    }
  }
}
</script>

<style scoped>
md-icon-button {
  --md-filled-icon-button-container-width: 24px;
  --md-filled-icon-button-container-height: 24px;
  --md-filled-icon-button-icon-size: 20px;
}
</style>
