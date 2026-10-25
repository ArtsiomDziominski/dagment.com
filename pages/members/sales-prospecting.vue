<template lang="pug">
div
  //- ListIndex
    //- .page-members-sales-prospecting
      ListsInnerHeaderComponent(header_name="Sales prospecting" :breadcrumb="breadcrumb" :config="config")
      MembersIndexComponent(v-slot:child type="sales_prospecting")
        nuxt-child
</template>

<script>
// import ListIndex from '@/components/pages/lists/index'

// import ListsInnerHeaderComponent from '@/components/pages/lists/listsInnerHeader'
// import MembersIndexComponent from '@/components/pages/members/index.vue'

export default {
  name: 'PageCompaniesSearchId',
  components: {
    // ListIndex
  },
  head() {
    return {
      title: 'Sales prospecting',
      meta: [
        {
          name: 'robots',
          content: 'noindex'
        }
      ]
    }
  }
  // data() {
  //   return {
  //     config: {
  //       form_label: 'Search members',
  //       store: 'members_sales_prospecting',
  //       file_name: '_members',
  //       store_name: 'members', // temporary
  //       headers_name: 'sales_prospecting' // temporary
  //     },
  //     breadcrumb: [
  //       {
  //         title: 'Sales prospecting',
  //         active: true,
  //         path: '/'
  //       }
  //     ]
  //   }
  // },
  // async fetch({ store, params }) {
  //   store.commit('members/clearFilters')
  //   store.commit('members_sales_prospecting/SET_MEMBERS', [])

  //   await Promise.all([
  //     store.dispatch('members_sales_prospecting/getAllMembers', {
  //       params: { ...store.getters['members/GET_FILTER'], 'contacts[type=email]': true }
  //     }),
  //     store.dispatch('companies/getIndustries', {
  //       params: {
  //         count: 1000
  //       }
  //     })
  //   ])
  // }
}
</script>
