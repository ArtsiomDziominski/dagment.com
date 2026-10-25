<template lang="pug">
.content-container
  h1 Interface
  .grid.cols-2.mb-30
    CommonFormField(label="Language")
      vSelect(v-model="language" :options="items" disabled single placeholder="Select language")
  vButton(theme="blue" size="1") Save
</template>

<script>
import { mapState } from 'vuex'

import CommonFormField from '@/components/common/form-field.vue'

export default {
  components: {
    CommonFormField
  },
  data() {
    return {
      items: [
        {
          id: 41,
          name: 'English'
        }
      ],
      language: 41
    }
  },
  computed: {
    ...mapState({
      user: (state) => state.auth.user,
      Languages: (state) => state.uno.Languages
    })
  }
}
</script>
