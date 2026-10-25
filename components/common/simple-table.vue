<template lang="pug">
.simple-table-component(:class="tableStyle")
  table
    thead.table-header
      tr.color-dark-5
        th(v-show="tableStyle === 'style-1'" width="1%")
          .w-100.j-center.ta-center #
        draggable.d-contents(:list="draggableHeaders" @update="$emit('update', draggableHeaders)")
          th.c-move(v-for="(item, index) in draggableHeaders")
            .flex.j-between.a-center.h-48
              div.fz-14 {{ item.name }}
              .column-controls.flex.gap-10.ml-30
                md-icon-button.simple-table-btn(v-tooltip="'Delete'" @click="$emit('remove', item)")
                  md-icon
                    svg(xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="currentColor")
                      path(d="M312-144q-29.7 0-50.85-21.15Q240-186.3 240-216v-480h-48v-72h192v-48h192v48h192v72h-48v479.57Q720-186 698.85-165T648-144H312Zm336-552H312v480h336v-480ZM384-288h72v-336h-72v336Zm120 0h72v-336h-72v336ZM312-696v480-480Z")
                md-icon-button.simple-table-btn(v-tooltip="'Drag to change order'" @click="")
                  md-icon
                    svg(xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="currentColor")
                      path(d="M288-168 96-360l192-192 51 51-105 105h294v72H234l105 105-51 51Zm384-240-51-51 105-105H432v-72h294L621-741l51-51 192 192-192 192Z")

    tbody.table-body(v-if="!loading")
      slot(v-if="$slots.default")
      template(v-else)
        tr(v-for="(item, index) in items" :key="index")
          td.color-gray-2.ta-center(v-show="tableStyle === 'style-1'") {{ index + 1 }}
          td.ws-nowrap(v-for="(td, tdIndex) in item" v-html="td")

  .loader(v-if="loading")
    .loader-wrapper.flex.column.a-center.j-center
      .spinner
      .text Loading...
</template>

<script>
import draggable from 'vuedraggable'

export default {
  name: 'SimpleTable',
  components: {
    draggable
  },
  props: {
    tableStyle: {
      type: String,
      default: 'style-1'
    },
    headers: Array,
    items: Array,
    loading: Boolean
  },
  data() {
    return {
      draggableHeaders: null
    }
  },
  watch: {
    headers() {
      this.draggableHeaders = [...this.headers]
    }
  },
  created() {
    this.draggableHeaders = [...this.headers]
  }
}
</script>
