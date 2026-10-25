<template lang="pug">
form.flex.column(@submit.prevent="submit")
  vInput.mb-25(v-model="contact" ref="contact" placeholder="Enter contact")
  vSelect.mb-30(v-model="type" single :options="types" placeholder="Contact type")
  .flex.j-between
    vButton.mt-40(theme="blue" size="1") Add contact
</template>

<script>
export default {
  name: 'AddContactPopup',
  data() {
    return {
      type: '',
      contact: '',
      disabled: false,
      types: [
        {
          id: 'email',
          name: 'Email'
        },
        {
          id: 'phone',
          name: 'Phone'
        }
      ]
    }
  },
  mounted() {
    this.$refs.contact.$el.focus()
  },
  methods: {
    submit() {
      if (!this.contact || !this.type || this.disabled) {
        return
      }

      this.disabled = true
      this.$api('postContacts', {
        data: [
          {
            type: this.type,
            contact: this.contact
          }
        ]
      })
        .then(() => {
          this.$store.dispatch('dashboard/getContacts')
          this.$emit('close')
        })
        .catch(() => {
          this.disabled = false
          this.$setNotice('error', 'Something went wrong!')
        })
    }
  }
}
</script>
