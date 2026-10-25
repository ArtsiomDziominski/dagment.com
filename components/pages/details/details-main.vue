<template lang="pug">
#basic-data.bg-light-1.rounded-2xl
  Breadcrumbs(:list="breadcrumbs")
  .flex.gap-10.w-100.pr-23.pl-20.pt-15.pb-10.overflow-x-auto.overflow-y-hidden
    template(v-if="isAdvanced")
      .flex.a-center.j-center.gap-8.px-15.bg-green-5.c-green-2.ws-nowrap.round-3(
        v-if="isPurchased"
      )
        vIcon(name="verified")
        .pt-2 Profile purchased
      md-filled-button(v-else @click="$emit('showHiddenData')" v-tooltip="'Show hidden data'")
        md-icon(slot="icon")
          svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
            path(d="M264-624h336v-96q0-50-35-85t-85-35q-50 0-85 35t-35 85h-72q0-80 56.23-136 56.22-56 136-56Q560-912 616-855.84q56 56.16 56 135.84v96h24q29.7 0 50.85 21.15Q768-581.7 768-552v384q0 29.7-21.16 50.85Q725.68-96 695.96-96H263.72Q234-96 213-117.15T192-168v-384q0-29.7 21.15-50.85Q234.3-624 264-624Zm0 456h432v-384H264v384Zm216.21-120Q510-288 531-309.21t21-51Q552-390 530.79-411t-51-21Q450-432 429-410.79t-21 51Q408-330 429.21-309t51 21ZM264-168v-384 384Z")
        | Show hidden data
    //- vButton(theme="white" icon="track_changes" @click="$setPopup('add-to-tracking', [profile])") Track changes
    //- vButton(theme="white" icon="bookmark_add" @click="$setPopup('add-to-watchlist', [profile])") Add to list
    //- vButton(theme="white" icon="download" @click="$emit('export')") Export
    //- ComparisonSelect(@addToComparison="addToComparison")
    //- vButton(theme="white" icon="share" @click="$setPopup('share')") Share
    md-filled-button(
      v-tooltip="'Unlock'"
      :disabled="true"
      @click="$setPopup('unlock-confirmation', [profile])")
      md-icon(slot="icon")
        svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
          path(d="M264-624h336v-96q0-50-35-85t-85-35q-50 0-85 35t-35 85h-72q0-80 56.23-136 56.22-56 136-56Q560-912 616-855.84q56 56.16 56 135.84v96h24q29.7 0 50.85 21.15Q768-581.7 768-552v384q0 29.7-21.16 50.85Q725.68-96 695.96-96H263.72Q234-96 213-117.15T192-168v-384q0-29.7 21.15-50.85Q234.3-624 264-624Zm0 456h432v-384H264v384Zm216.21-120Q510-288 531-309.21t21-51Q552-390 530.79-411t-51-21Q450-432 429-410.79t-21 51Q408-330 429.21-309t51 21ZM264-168v-384 384Z")
      | Unlock
    md-outlined-button(
      v-tooltip="'Track updates'"
      :disabled="true"
      @click="$setPopup('add-to-tracking', [profile])")
      md-icon(slot="icon")
        svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
          path(d="M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880h40v331q18 11 29 28.5t11 40.5q0 33-23.5 56.5T480-400q-33 0-56.5-23.5T400-480q0-23 11-41t29-28v-86q-52 14-86 56.5T320-480q0 66 47 113t113 47q66 0 113-47t47-113q0-36-14.5-66.5T586-600l57-57q35 33 56 78.5t21 98.5q0 100-70 170t-170 70q-100 0-170-70t-70-170q0-90 57-156.5T440-717v-81q-119 15-199.5 105T160-480q0 134 93 227t227 93q134 0 227-93t93-227q0-69-27-129t-74-104l57-57q57 55 90.5 129.5T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z")
      | Track updates
    md-outlined-button(
      v-tooltip="'Add to list'"
      :disabled="true"
      @click="$setPopup('add-to-watchlist', [profile])") 
      md-icon(slot="icon")
        svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
          path(d="M200-120v-640q0-33 23.5-56.5T280-840h240v80H280v518l200-86 200 86v-278h80v400L480-240 200-120Zm80-640h240-240Zm400 160v-80h-80v-80h80v-80h80v80h80v80h-80v80h-80Z")        
      | Save

  .w-100.overflow-x-auto.pb-30
    table.vertical-table
      tbody
        tr(v-for="(value, name) in items")
          td(width="1%")
            .name {{ name }}
          td
            .flex.a-center.j-between.mr-30(v-if="typeof value === 'object'")
              .value(v-html="value.html")
              //- DetailsDropdown(:anchor="name.replaceAll(' ', '-')" :options="value.options")
            .value(v-else v-html="value")
            .w-100.overflow-x-auto

  .div(v-show="false")
    nuxt-link(
      v-for="([name, href], index) in dropDownSeoLinks"
      :key="index"
      :to="localePath(href)"
    ) {{ name }}
</template>

<script>
import ComparisonSelect from '@/components/pages/comparison/comparison-select.vue'
import renderDetailsItem from '@/helpers/render/details/render-details-item'
import DetailsDropdown from '@/components/pages/details/details-dropdown.vue'
import Breadcrumbs from '@/components/common/breadcrumbs.vue'

export default {
  name: 'DetailsMain',
  components: {
    ComparisonSelect,
    DetailsDropdown,
    Breadcrumbs
  },
  props: {
    profile: Object,
    isPurchased: Boolean,
    isAdvanced: Boolean,
    breadcrumbs: Array
  },
  computed: {
    items: ({ profile, $renderLocation }) => renderDetailsItem.hero(profile, { $renderLocation }),

    dropDownSeoLinks: ({ items }) => {
      const options = Object.values(items)
        .filter((a) => typeof a === 'object' && a.options)
        .map((a) => a.options)
        .flat()
      return options
    }
  },
  methods: {
    addToComparison() {
      const entity = this.$entities.legal_entity
      this.$store.commit('comparison/addItems', [entity.getID(this.profile)])
    }
  }
}
</script>
