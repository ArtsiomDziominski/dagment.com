<template lang="pug">
.details-render-component.flex.column.gap-10
  DetailsMain(
    :profile="profile"
    :is-purchased="isPurchased"
    :is-advanced="isAdvanced"
    @export="exportProfile"
    @showHiddenData="purchaseProfile"
    :breadcrumbs="breadcrumbs"
  )
  .flex.column.bg-light-1.rounded-2xl(v-for="config in configs")
    DetailsItem(
      :details-item-id="computeId(config.name)"
      :profile="profile"
      :config="config"
      :is-purchased="isPurchased"
      :is-advanced="isAdvanced"
      @showHiddenData="purchaseProfile"
    )
</template>

<script>
import DetailsMain from './details-main.vue'
import DetailsItem from './details-item.vue'

export default {
  name: 'DetailsRender',
  components: {
    DetailsMain,
    DetailsItem
  },
  props: {
    profile: Object,
    configs: Array,
    isPurchased: Boolean,
    isAdvanced: Boolean,
    breadcrumbs: Array
  },
  methods: {
    computeId(name) {
      return name.toLowerCase().replace(/\s/g, '-')
    },
    exportProfile() {
      const entity = this.$entity()
      this.$setTemporal({ type: 'row-selected', items: [this.profile] })
      this.$router.push(this.localePath(`/${entity.searchHref}/export/`))
    },
    purchaseProfile() {
      // TODO: Hardcode for legal_entity
      const data = {
        quantity: 1,
        object_type: 'entity_profile',
        object_subtype: 'legal_entity',
        object_id: this.profile.legal_entities.id
      }
      this.$setPopup('purchase-confirmation', {
        data,
        productName: 'Profiles: Complete company profile',
        text: 'You are going to purchase complete company profile. {credits} credits will be deducted from your account.'
      })
    }
  }
}
</script>
