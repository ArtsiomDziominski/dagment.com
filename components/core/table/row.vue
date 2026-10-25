<template lang="pug" functional>
tr(@click="listeners.navigate" :class="[data.staticClass, data.class]")
  td(v-if="props.hasCheckbox" @click.stop="")
    vCheckbox(:value="props.isSelected" @click="listeners.select")
  td.color-gray-2.ta-center(v-if="props.tableStyle === 'style-1'") {{ props.rowIndex + 1 + (props.page - 1) * props.count }}
  td(
    v-for="(td, index) in props.computedItem"
    :key="index"
    :width="td && td.short ? '1%' : 'auto'"
    :class="td && td.classes ? td.classes : ''"
    :style="td && td.style ? td.style : ''"
  )
    div(v-if="[undefined, null, ''].includes(td)")
    nuxt-link(
      v-else-if="td.href"
      :to="props.localePath(td.href)"
      :target="td.target || '_blank'"
      v-html="td.value"
    )
    vIcon.icon(
      v-else-if="td.type === 'icon'"
      :name="[true, 'true'].includes(td.value) ? 'check' : 'close'"
      :class="[true, 'true'].includes(td.value) ? 'green' : 'red'"
    )
    div(v-else v-html="[undefined, null, ''].includes(td.value) ? td : td.value")

  td(v-if="(props.buttons && props.buttons.length) || (props.filtersMenu && props.filtersMenu.length)" width="1%" @click.stop="")
    .rect-icons.show-on-tr-hover
      //- md-icon-button(
      //-   v-for="button in props.buttons"
      //-   :key="button.key"
      //-   v-tooltip="button.tooltip"
      //-   theme="white"
      //-   :icon="button.icon"
      //-   @click="listeners.emit(button.key, props.item)"
      //- )
    //- .rect-icons.show-on-tr-hover
    //-   vButton.btn(
    //-     v-for="button in props.buttons"
    //-     :key="button.key"
    //-     v-tooltip="button.tooltip"
    //-     theme="white"
    //-     :icon="button.icon"
    //-     @click="listeners.emit(button.key, props.item)"
    //-   )
    .rect-icons
      md-icon-button.icon-btn.show-on-tr-hover(
        v-for="button in props.buttons"
        v-tooltip="button.tooltip"
        :key="button.key"
        @click="listeners.emit(button.key, props.item)"
      )
        md-icon
          svg(xmlns="http://www.w3.org/2000/svg" height="16px" viewBox="0 -960 960 960" width="16px" fill="currentColor")
            path(:d="button.icon")
      div(v-if="props.filtersMenu && props.filtersMenu.length")
        md-icon-button.icon-filter(
          v-tooltip="'Menu'"
          :id="props.menuId"
          @click="props.toggleFilterMenu"
        )
          md-icon
            svg(xmlns="http://www.w3.org/2000/svg" height="16px" viewBox="0 -960 960 960" width="16px" fill="currentColor")
              path(d="M480-160q-33 0-56.5-23.5T400-240q0-33 23.5-56.5T480-320q33 0 56.5 23.5T560-240q0 33-23.5 56.5T480-160Zm0-240q-33 0-56.5-23.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 33-23.5 56.5T480-400Zm0-240q-33 0-56.5-23.5T400-720q0-33 23.5-56.5T480-800q33 0 56.5 23.5T560-720q0 33-23.5 56.5T480-640Z")
        client-only
          vDropdownMenu(
            :menu="props.filtersMenu"
            @action="props.filtersAction($event, props.item)"
            :anchor="props.menuId"
            :open="props.isFilterMenuOpen"
            @close="props.handleMenuClose"
          )
</template>

<script>
export default {
  name: 'TableRow',
  props: {
    item: Object,
    rowIndex: Number,
    page: Number,
    tableStyle: String,
    count: Number,
    computedItem: Array,
    hasCheckbox: Boolean,
    isSelected: Boolean,
    buttons: Array,
    localePath: Function,
    filtersAction: Function,
    handleMenuClose: Function,
    toggleFilterMenu: Function,
    filtersMenu: Array,
    isFilterMenuOpen: Boolean,
    menuId: String
  }
}
</script>
