<template lang="pug">
.dynamic-select-component(
  v-outside="close"
  :class="classes"
  tabindex="0"
  @focus="isFocus = true"
  @blur="isFocus = false"
)
  .selected(@click="open")
    .placeholder.value.ws-nowrap(v-if="!hasValue") {{ placeholder }}
    .flex.f-wrap
      .chip(v-for="(item, index) in value" :key="index") {{ item.name }}
        .cross(@click="remove(item)")
          vIcon(name="close" size="16")

  .items-list(v-show="isOpen")
    input(ref="searchInput" v-model="searchInput" placeholder="Search" @input="qInput")
    .item(
      v-for="(item, index) in items"
      :key="index"
      :class="{ active: value.find((e) => e.id === item.id) }"
      @click="set(item)"
    ) {{ item.name }}
</template>

<script>
export default {
  name: 'DynamicSelectComponent',
  props: {
    multi: Boolean,
    disabled: Boolean,
    value: Array,
    items: Array,
    placeholder: {
      type: String,
      default: 'Any value'
    }
  },
  data() {
    return {
      searchInput: '',
      isFocus: false,
      isOpen: false,
      selected: []
    }
  },
  computed: {
    hasValue() {
      return this.value && this.value.length
    },
    classes() {
      return [
        {
          focus: this.isFocus,
          open: this.isOpen,
          filled: this.value && this.value.length,
          disabled: this.disabled
        }
      ]
    }
  },
  methods: {
    open() {
      this.isOpen = true
      setTimeout(() => {
        this.$refs.searchInput.focus()
      }, 0)
    },
    close() {
      this.searchInput = ''
      this.isOpen = false
      this.isFocus = false
    },
    remove(item) {
      const newVal = this.value.slice().filter((e) => e !== item)
      this.emit(newVal)
    },
    set(item) {
      if (this.value.find((e) => e.id === item.id)) {
        this.remove(item)
      } else {
        this.select(item)
      }
    },
    select(item) {
      const newVal = this.value.slice()
      newVal.push(item)
      this.emit(newVal)
    },
    emit(value) {
      this.$emit('input', value)
      this.$emit('change', value)
    },
    qInput() {
      this.$emit('request', this.searchInput)
    }
  }
}
</script>
