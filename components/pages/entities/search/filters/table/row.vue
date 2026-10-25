<template lang="pug" functional>
tr(
  @click="props.expandable ? listeners.toggleExpand(props.rowIndex, props.item) : listeners.navigate"
  :class="[data.staticClass, data.class, { selected: props.isSelected, 'expandable-row': props.expandable, expanded: props.expanded }]"
)
  td(v-if="props.hasCheckbox" @click.stop="")
    div.px-16.flex.j-center
      vCheckbox(:value="props.isSelected" @click="listeners.select(item)")
  td.c-pointer(
    v-for="(td, index) in props.computedItem"
    :key="index"
    :width="(td && td.short) || (td && td.type === 'archive-icon') ? '1%' : 'auto'"
    :class="td && td.classes ? td.classes : ''"
    :style="td && td.style ? td.style : ''"
    @click="listeners.select(item)"
  )
    div(v-if="[undefined, null, ''].includes(td)")
    nuxt-link(
      v-else-if="td.href"
      :to="props.localePath(td.href)"
      :target="td.target || '_blank'"
      v-html="td.value"
    )
    .flex.a-center.gap-10(v-else-if="td.type === 'archive'")
      md-icon.icon-archive(v-if="props.expanded")
        svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#373737")
          path(d="M168-192q-32 0-52-21t-20-51v-432q0-30 20-51t52-21h216l96 96h313q31 0 50.5 21t21.5 51H168v336l78-264h690l-85 285q-8 23-21 37t-38 14H168Z")
      md-icon.icon-archive(v-else)
        svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#373737")
          path(d="M168-192q-29 0-50.5-21.5T96-264v-432q0-30 21.5-51t50.5-21h216l96 96h312q30 0 51 21t21 51v336q0 29-21 50.5T792-192H168Z")
      span.ws-nowrap {{ td.value }}
    .flex.a-center.gap-10(v-else-if="td.type === 'file_icon'")
      md-icon
        svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
          path(d="M168-192q-29 0-50.5-21.5T96-264v-432q0-29.7 21.5-50.85Q139-768 168-768h216l96 96h312q29.7 0 50.85 21.15Q864-629.7 864-600v336q0 29-21.15 50.5T792-192H168Zm0-72h624v-336H450l-96-96H168v432Zm0 0v-432 432Z")
      span {{ td.value }}
    .flex.a-center.j-end(v-else-if="td.type === 'folder-arrow-icon'")
      md-icon
        svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#373737")
          path(d="M480-333 240-573l51-51 189 189 189-189 51 51-240 240Z")
    .flex.a-center.j-end(v-else-if="td.type === 'file-arrow-icon'")
      md-icon
        svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#373737")
          path(d="M522-480 333-669l51-51 240 240-240 240-51-51 189-189Z")
    vIcon.icon(
      v-else-if="td.type === 'icon'"
      :name="[true, 'true'].includes(td.value) ? 'check' : 'close'"
      :class="[true, 'true'].includes(td.value) ? 'green' : 'red'"
    )
    div(v-else v-html="[undefined, null, ''].includes(td.value) ? td : td.value")

  td(v-if="(props.buttons && props.buttons.length) || (props.filtersMenu && props.filtersMenu.length)" width="1%" @click.stop="")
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

  td.filter-forms(v-if="props.isFieldRecords || props.isFieldAvailability" @click.stop="")
    .flex.gap-10.mw-400(:class="{ 'show-on-tr-hover': !isMobile }")

      vSelect.small(
          v-if="props.isFieldAvailability"
          :value="props.fields.availability"
          :options="props.selectOptions"
          single
          placeholder=""
          :minWidthSelect="'153px'"
          @change="listeners.selectAvailability($event)"
        )
      .flex.gap-10.mw-240(v-if="props.isFieldRecords")
        md-outlined-text-field.small(
          :value="props.fields.from ? String(props.fields.from) : ''"
          label="Min. records"
          type="text"
          @input="listeners.setMin($event.target.value ? String($event.target.value) : '')"
        )
        md-outlined-text-field.small(
          :value="props.fields.to ? String(props.fields.to) : ''"
          label="Max. records"
          type="text"
          @input="listeners.setMax($event.target.value ? String($event.target.value) : '')"
        )
</template>

<script>
import FormField from '~/components/common/form-field.vue'

export default {
  name: 'FilterTableRow',
  components: {
    FormField
  },
  props: {
    item: Object,
    rowIndex: Number,
    page: Number,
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
    menuId: String,
    isFieldAvailability: Boolean,
    isFieldRecords: Boolean,
    selectOptions: Array,
    expanded: Boolean,
    expandable: Boolean,
    fields: {
      type: Object,
      default: () => ({ availability: '', min: '', max: '' })
    }
  }
}
</script>

<style scoped>
md-outlined-text-field.small {
  --md-outlined-text-field-top-space: 4px;
  --md-outlined-text-field-bottom-space: 4px;
  background: #fff;
}
.small {
  --md-outlined-field-top-space: 4px;
  --md-outlined-field-bottom-space: 4px;
  background: #fff;
}
.expandable-row {
  cursor: pointer;
}
md-filled-tonal-icon-button.icon-archive {
  --md-filled-tonal-icon-button-icon-color: var(--color-gray-5);
}
</style>
