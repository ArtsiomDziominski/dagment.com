<template lang="pug">
//- .table-select-form-component.absolute.flex.column.round-4
//-   .flex.a-center.j-between.px-20.py-15.bd-b
//-     div Select
//-     vIconBtn(icon="close" @click="$emit('close')")
//-   .px-20.pt-15.pb-10
//-     vCheckbox(:value="type === 'on-page'" @click="set('on-page')") Records on this page
//-   .px-20.pb-10
//-     vCheckbox(:value="type === 'all-records'" @click="set('all-records')") All records
//-   .flex.a-center.px-20.pb-15
//-     vCheckbox(:value="type === 'first-records'" @click="set('first-records')")
//-     .flex.a-center.ml-12
//-       div First
//-       input(:value="count" type="number" min="1" @input="input" @click="type = 'first-records'")
//-       div records
//-   .px-20.py-15.bd-t
//-     vButton(theme="blue" @click="apply") Apply
.table-select-form-component.absolute.flex.column.round-4
  .flex.a-center.j-between.px-20.py-15.bd-b
    div Select
    vIconBtn(icon="close" @click="$emit('close')")
  .flex.a-center.px-20.pb-15.pt-15(v-for="field in fieldsForm" :key="field.value")
    label.flex.a-center.w-content.fz-14.fw-400(:style="'cursor: pointer'")
      vCheckbox(:value="type === field.value" @click="set(field.value)")
      .flex.a-center.ml-15
        div {{ field.label[0] }}
        input(
          v-if="field.type === 'input'"
          :value="count"
          type="number"
          min="1"
          @input="input"
          @click="type = 'first-records'"
        )
        div(v-if="field.type === 'input'") {{ field.label[1] }}
  .px-20.py-15.bd-t
    md-filled-button(theme="blue" @click="apply") Apply
</template>

<script>
export default {
  name: 'TableSelectForm',
  props: {
    fieldsForm: {
      type: Array,
      default: [
        { type: 'checkbox', label: ['Records on this page'], value: 'on-page' },
        { type: 'checkbox', label: ['All records'], value: 'all-records' },
        { type: 'input', label: ['First', 'records'], value: 'first-records' },
      ]
    },
    selectForm: Object
  },
  data() {
    return {
      type: null,
      count: 50,
      max: 10000
    }
  },
  created() {
    const { type, count } = this.selectForm
    this.type = type
    this.count = count
  },
  methods: {
    set(type) {
      this.type = this.type === type ? null : type
    },
    input({ target }) {
      if (target?.value) {
        const count = Number(target.value)
        if (count < 1) this.count = 1
        if (count > this.max) this.count = this.max
        this.count = count
      } else this.count = 1
    },
    apply() {
      this.$emit('apply', { type: this.type, count: this.count })
      this.$emit('close')
    }
  }
}
</script>
