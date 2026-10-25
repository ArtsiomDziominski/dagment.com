<template lang="pug">
.what-makes-our-data-component
  .w-container.md
    .home-page-title What makes our data unique
    .home-grid-container.md-2-cols
      HomeGridItem(
        v-for="(item, index) in $options.list"
        :key="index"
        :config="item"
        :localePath="localePath"
      )
</template>

<script>
import HomeGridItem from '@/components/pages/home/home-grid-item.vue'

export default {
  name: 'OurIncredibleTools',
  components: {
    HomeGridItem
  },
  list: [
    {
      icon: 'verified_user',
      name: 'Data sources',
      text: 'Only official government databases. We do not use third party providers, unverified sources, social networks, etc.',
      href: ' /info/pages/data-data-sources-5/'
    },
    {
      icon: 'apps',
      name: 'Data variety',
      text: 'We collect and process absolutely all data about companies. Small data matters. Our database is the largest in the world.',
      href: ' /info/pages/data-data-types-4/'
    },
    {
      icon: 'rule',
      name: 'Data standardization',
      text: 'Data from different countries and sources are brought to a single form. This greatly improves performance.',
      href: ' /info/pages/data-data-standardization-6/'
    },
    {
      icon: 'schedule',
      name: 'Data update frequency',
      text: 'Essential data is updated daily. You can be sure that the data is up to date.',
      href: '/info/pages/data-data-update-frequency-372/'
    }
  ]
}
</script>
