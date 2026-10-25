<template lang="pug">
div(v-if="!single")
  .select-component(v-outside="close" ref="select-component" :class="classes" tabindex="0")
    .selected(@click="toggle" :class="{'active': isPortalShow}")
      vIcon.mr-10(v-if="icon" :name="icon" size="16")
      template(v-if="isFilled")
        .value.ws-nowrap(v-if="single") {{ computedValue }}
        .flex.f-wrap.gap-4(v-else)
          .chip(v-for="(item, index) in computedValue" :key="index" @click="remove(item)")
            div(v-html="item[config.name]")
            .remove-icon
              vIcon(name="close" size="12")
      .placeholder.ws-nowrap(v-else) {{ placeholder }}
      vIcon.expand-icon.active(name="arrow_drop_up" size="16" v-if="isPortalShow")
      vIcon.expand-icon(name="arrow_drop_down" size="16" v-else)

    //- TODO: FIX ABSOLUTE POSITION ON SCROLL
    client-only
      Portal(:disabled="!isPortalShow" to="select")
        .select-options(
          v-if="isPortalShow"
          :style="{ left: pos.x + 'px', top: pos.y + 'px', minWidth: minWidth }"
        )
          .options
            input.search-input(
              v-show="showSearchInput"
              v-model="searchInput"
              ref="searchInput"
              placeholder="Search"
            )
            .option(
              v-for="(item, index) in searchedOptions"
              :key="index"
              :class="{ active: checkActive(item.id), disabled: item.disabled }"
              v-html="item[config.name]"
              @click="set(item)"
            )
  //- .select-component(v-outside="close" ref="select-component" :class="classes" tabindex="0")
  //-   .selected(
  //-     @click="toggle"
  //-     :class="{'active': isPortalShow}"
  //-   )
  //-     vIcon.mr-10(v-if="icon" :name="icon" size="16")
  //-     template(v-if="isFilled")
  //-       .value.ws-nowrap(v-if="single") {{ computedValue }}
  //-       md-chip-set.flex.f-wrap.gap-4(v-else)
  //-         md-input-chip(v-for="(item, index) in computedValue" :key="index" @click="remove(item)" @remove="remove(item)")
  //-           div(v-html="item[config.name]")
  //-     .placeholder.ws-nowrap(v-else) {{ placeholder }}
  //-     vIcon.expand-icon.active(name="arrow_drop_down" size="16" v-if="isPortalShow")
  //-     vIcon.expand-icon(name="arrow_drop_down" size="16" v-else)

  //-   //- TODO: FIX ABSOLUTE POSITION ON SCROLL
  //-   client-only
  //-     Portal(:disabled="!isPortalShow" to="select")
  //-       .select-options(
  //-         v-if="isPortalShow"
  //-         :style="{ left: pos.x + 'px', top: pos.y + 'px', minWidth: minWidth }"
  //-       )
  //-         .options
  //-           input.search-input(
  //-             v-show="showSearchInput"
  //-             v-model="searchInput"
  //-             ref="searchInput"
  //-             placeholder="Search"
  //-           )
  //-           .option(
  //-             v-for="(item, index) in searchedOptions"
  //-             :key="index"
  //-             :class="{ active: checkActive(item.id), disabled: item.disabled }"
  //-             v-html="item[config.name]"
  //-             @click="set(item)"
  //-           )
div(v-else)
  md-outlined-select(:label='placeholder' :position="'fixed'" :disabled="disabled").w-100
    md-select-option(
      v-for="(item, index) in searchedOptions"
      :key="index"
      :value="item[config.name]"
      :selected="hasSelectedOption ? index === 0 : index === selected"
      :disabled="item.disabled || disabled"
      @click="set(item)"
    )
      div(slot="headline" v-html="item[config.name]")
</template>

<script>
export default {
  name: 'SelectComponent',
  props: {
    value: {
      type: [Array, Object, String, Number],
      default: null
    },
    // TODO: only using for new-tracking search-filters
    selectWholeOption: {
      type: Boolean,
      default: true
    },
    hasSelectedOption: {
      type: Boolean,
      default: false
    },
    options: Array,
    icon: String,
    single: Boolean,
    typeReturn: String,
    stable: Boolean,
    theme: {
      default: 'default',
      type: String
    },
    size: {
      default: 'default',
      type: String
    },
    placeholder: {
      type: String,
      default: 'Values'
    },
    selected: {
      type: Number,
      default: -1
    },
    config: {
      type: Object,
      default: () => ({
        key: 'id',
        name: 'name'
      })
    },
    hasSearchInput: {
      type: Boolean,
      default: true
    },
    disabled: Boolean
  },
  data() {
    return {
      searchInput: '',
      isOpen: false,
      pos: {
        x: 0,
        y: 0
      },
      minWidth: 0
    }
  },
  computed: {
    classes() {
      return [
        `size-${this.size}`,
        `theme-${this.theme}`,
        {
          open: this.isOpen,
          filled: this.isFilled,
          disabled: this.disabled
        }
      ]
    },
    computedValue: ({ value, single, computedOptions, selectWholeOption }) => {
      if (single) return computedOptions.find((a) => a.id === value)?.name
      else if (selectWholeOption) return value
      return value.map((a) => computedOptions.find((b) => b.id === a))
    },
    isFilled: ({ single, value }) => (single ? ![null, ''].includes(value) : value?.length),
    isPortalShow: ({ isOpen, options }) => isOpen && options.length,
    showSearchInput: ({ options, hasSearchInput }) => hasSearchInput && options?.length >= 8,
    computedOptions() {
      const { key, name } = this.config
      return this.options.map((a) => {
        if (typeof a !== 'object')
          return {
            [key]: a,
            [name]: a
          }
        return a
      })
    },
    searchedOptions() {
      const { name } = this.config
      const searchInput = this.searchInput.toLowerCase()
      return this.computedOptions.filter((a) => a[name].toLowerCase().includes(searchInput))
    }
  },
  watch: {
    isOpen(val) {
      if (!val)
        this.pos = {
          x: 0,
          y: 0
        }
    }
  },
  methods: {
    toggle(e) {
      const selectComponent = this.$refs['select-component']
      const { left, top, height, width } = selectComponent.getBoundingClientRect()

      this.minWidth = width + 'px'

      if (!this.isOpen)
        this.pos = {
          x: left + window.scrollX,
          y: top + window.scrollY + height
        }
      this.isOpen = !this.isOpen

      setTimeout(() => {
        if (this.showSearchInput && this.$refs.searchInput) this.$refs.searchInput.focus()
      }, 0)
    },
    close() {
      this.isOpen = false
      this.searchInput = ''
    },
    checkActive(id) {
      if (this.single) return this.value === id
      if (this.selectWholeOption)
        return Array.isArray(this.value) && this.value.find((a) => a.id === id)
      else return Array.isArray(this.value) && this.value.find((a) => a === id)
    },
    set(option) {
      if (this.single) {
        if (Number(option.id) === Number(this.value)) {
          if (!this.stable) this.remove(null)
        } else this.select(option)
        this.close()
        return
      }

      if (this.selectWholeOption) {
        if (Array.isArray(this.value) && this.value.find((a) => a.id === option.id))
          this.remove(option)
        else this.select(option)
      } else {
        if (Array.isArray(this.value) && this.value.find((a) => a === option.id))
          this.remove(option)
        else this.select(option)
      }
    },
    select(option) {
      if (this.single) {
        if (this.typeReturn === 'object') this.emit(option)
        else this.emit(option.id)
      }
      else if (this.selectWholeOption) this.emit([...this.value, option])
      else if (Array.isArray(option.id)) this.emit([...this.value, option.id])
      else this.emit(option)
    },
    remove(option = {}) {
      // if (!this.hasSearchInput) return
      if (this.single) this.emit(null)
      else if (this.selectWholeOption) this.emit([...this.value.filter((a) => a.id !== option.id)])
      else this.emit([...this.value.filter((a) => a !== option.id)])
    },
    emit(value) {
      this.$emit('input', value)
      this.$emit('change', value)
    }
  }
}
</script>
