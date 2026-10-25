<template lang="pug">
.our-incredible-tools-component.w-container.md
  div(
    v-for="(item, index) in list"
    :key="index"
    )
    h2.home-page-title {{item.title}}
    .home-grid-container
      HomeGridItem(
        v-for="(el, idx) in item.items"
        :key="idx"
        :config="el"
        :index="idx"
        :localePath="localePath"
        :colors="$options.colors"
      )
</template>

<script>
import ourIncredibleTools from '@/helpers/data/home/our-incredible-tools'
import HomeGridItem from '@/components/pages/home/home-grid-item.vue'

export default {
  name: 'OurIncredibleTools',
  components: {
    HomeGridItem
  },
  data() {
    return {
      list: [],
      colors: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 6, 13, 3, 14]
    }
  },
  created() {
    this.list = ourIncredibleTools
  }
}
</script>
