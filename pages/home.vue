<template lang="pug">
.flex
  Sidebar
  
  .home-page-component
    Hero
    OurIncredibleTools
    OurUnrivaledData
    //- WhatMakesOurData
    //- Join
</template>

<script>
import Hero from '@/components/pages/home/hero.vue'
import OurIncredibleTools from '@/components/pages/home/our-incredible-tools.vue'
import OurUnrivaledData from '@/components/pages/home/our-unrivaled-data.vue'
import Sidebar from '@/components/global/sidebar/sidebar.vue'
// import WhatMakesOurData from '@/components/pages/home/what-makes-our-data.vue'
// import Join from '@/components/pages/home/join.vue'

export default {
  name: 'HomePage',
  components: {
    Hero,
    OurIncredibleTools,
    OurUnrivaledData,
    Sidebar
    // WhatMakesOurData,
    // Join
  }
}
</script>

<style scoped>
.home-page-component {
  width: 100%;
  min-width: 0;
  margin: 0 auto;
}
</style>
