<template lang="pug">
.cards-grid-component.flex.a-start.j-between.gap-8.w-100
  .card.flex.column.w-100.mh-209(
    v-for="(item, index) in cards"
    :key="index"
  )
    .label.flex.j-between.a-center
      h2.fz-25.fw-400.color-dark-5 {{ item.label }}
      md-filled-tonal-icon-button(
        v-if="item.label === 'Subscription'"
        @click="openSideSheet"
        v-tooltip="$store.state.isSidebarShow ? 'Hide menu' : 'Show menu'"
        :style="'--md-filled-tonal-icon-button-container-color: ' + ($store.state.isSidebarShow ? '#cfe5f8' : '#efefef')"
      )
        md-icon
          svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
            path(d="M120-240v-80h520v80H120Zm664-40L584-480l200-200 56 56-144 144 144 144-56 56ZM120-440v-80h400v80H120Zm0-200v-80h520v80H120Z")
    .buttons.flex.a-center.gap-10.pb-10
      div(v-for="(button, index) in item.buttons" :key="index")
        nuxt-link(:to="localePath(button.href)")
          md-filled-button(v-if="item.label === 'Subscription'", v-tooltip="button.tooltip")
            md-icon(:style="'width: 20px; height: 20px;'" slot="icon")
              svg(xmlns="http://www.w3.org/2000/svg" height="30px" viewBox="0 -960 960 960" width="30px" fill="currentColor")
                path(d="M280-160v-66.67h400V-160H280Zm166.67-166.67V-673L331.33-558l-46.66-46.67L480-800l195.33 195.33L628.67-558 513.33-673v346.33h-66.66Z")
            | Upgrade    
          md-outlined-button(v-else v-tooltip="button.tooltip")
            | {{ button.btnText }}
      //- vButton(v-for="(button, index) in item.buttons" :key="index" :theme="button.btnTheme" :to="localePath(button.href)" size="1" :outline="button.outline ? true : false") {{ button.btnText }}
    .values.flex.a-center(
      :style="`gap: ${item.gap};`"
    )
      .value(v-for="(value, index) in item.values").flex.column.gap-7
        .title.fz-14.fw-500 {{ value.title }}
        b.description.fz-20 {{ value.description || '0' }}
</template>

<script>
export default {
  name: 'CardsGrid',
  props: {
    cards: Array
  },
  methods: {
    openSideSheet() {
      this.$store.commit('toggleSidebar')
    }
  }
}
</script>

<style scoped>
md-outlined-button {
  --md-outlined-button-label-text-color: var(--color-gray-5);
  --md-outlined-button-hover-label-text-color: var(--color-gray-5);
  --md-outlined-button-pressed-label-text-color: var(--color-gray-5);
  --md-outlined-button-focus-label-text-color: var(--color-gray-5);
  --md-outlined-button-icon-color: var(--color-gray-5);
  --md-outlined-button-hover-icon-color: var(--color-gray-5);
  --md-outlined-button-pressed-icon-color: var(--color-gray-5);
  --md-outlined-button-focus-icon-color: var(--color-gray-5);
}
</style>
