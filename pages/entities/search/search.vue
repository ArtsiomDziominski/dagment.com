<template lang="pug">
Search(
  :entityType="entityType"
  :filterParams="filterParams"
  :selected="selected"
  @change="filtersChanged"
)
  .bg-light-1.rounded-2xl
    div.tabs-container.flex.pt-11
      md-tabs
        md-primary-tab(:active="entityType === 'legal_entity'").fz-15.pr-26.pl-20
          nuxt-link.flex.a-center.j-center.h-100(:to="'/companies/search/'" :title="'Search companies'") Companies
        md-primary-tab(:active="entityType === 'member'").fz-15.pr-26
          nuxt-link.flex.a-center.j-center.h-100(:to="'/connections/search/'" :title="'Search connections'") Connections
        md-primary-tab.fz-15.pr-26
          nuxt-link.flex.a-center.j-center.h-100(:to="'#'" :title="'Search transactions'") Transactions
        md-primary-tab.fz-15.pr-26
          nuxt-link.flex.a-center.j-center.h-100(:to="'#'" :title="'Search permits'") Permits
        md-primary-tab.fz-15.pr-26
          nuxt-link.flex.a-center.j-center.h-100(:to="'#'" :title="'Search real estate'") Real estate
      md-icon-button.tab-btn.mt-3.mb-3.ml-3.mr-10
        md-icon
          svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#373737")
            path(d="M240-400q-33 0-56.5-23.5T160-480q0-33 23.5-56.5T240-560q33 0 56.5 23.5T320-480q0 33-23.5 56.5T240-400Zm240 0q-33 0-56.5-23.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 33-23.5 56.5T480-400Zm240 0q-33 0-56.5-23.5T640-480q0-33 23.5-56.5T720-560q33 0 56.5 23.5T800-480q0 33-23.5 56.5T720-400Z")
    .flex.j-between.a-center.header-container(v-if="routeName === '/companies/search/'")
      h1.fw-400 Search companies
      md-filled-tonal-icon-button(
        @click="openSideSheet"
        v-tooltip="$store.state.isSidebarShow ? 'Hide filters' : 'Show filters'"
        :style="'--md-filled-tonal-icon-button-container-color: ' + ($store.state.isSidebarShow ? '#cfe5f8' : '#efefef')"
      )
        md-icon
          svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
            path(d="M120-240v-80h520v80H120Zm664-40L584-480l200-200 56 56-144 144 144 144-56 56ZM120-440v-80h400v80H120Zm0-200v-80h520v80H120Z")

    div(v-else).pb-7
      Breadcrumbs(:list="breadcrumbs")
    //- div.tabs-container.flex
    //-   md-tabs
    //-     md-primary-tab.fz-15.pr-26.pl-20
    //-       nuxt-link(:to="'#'" :title="'Search companies'") Companies
    //-     md-primary-tab.fz-15.pr-26
    //-       nuxt-link(:to="'#'" :title="'Search members'") Members
    //-     md-primary-tab.fz-15.pr-26
    //-       nuxt-link(:to="'#'" :title="'Search transactions'") Transactions
    //-     md-primary-tab.fz-15.pr-26
    //-       nuxt-link(:to="'#'" :title="'Search permits'") Permits
    //-     md-primary-tab.fz-15.pr-26
    //-       nuxt-link(:to="'#'" :title="'Search real estate'") Real estate
    //-   md-icon-button.tab-btn.mt-3.mb-3.ml-3.mr-10
    //-     md-icon
    //-       svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#373737")
    //-         path(d="M240-400q-33 0-56.5-23.5T160-480q0-33 23.5-56.5T240-560q33 0 56.5 23.5T320-480q0 33-23.5 56.5T240-400Zm240 0q-33 0-56.5-23.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 33-23.5 56.5T480-400Zm240 0q-33 0-56.5-23.5T640-480q0-33 23.5-56.5T720-560q33 0 56.5 23.5T800-480q0 33-23.5 56.5T720-400Z")
    //- .flex.gap-10.w-100.pr-23.pl-20.pt-29.pb-10.overflow-x-auto.overflow-y-hidden
    .flex.gap-10.w-100.pr-23.pl-20.pt-7.pb-10.overflow-x-auto.overflow-y-hidden
      md-outlined-button(
        v-tooltip="'Monitor changes'"
        :id='"track"'
        @click="toggleFilterMenu"
      )
        md-icon(slot="icon")
          svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
            path(d="M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880h40v331q18 11 29 28.5t11 40.5q0 33-23.5 56.5T480-400q-33 0-56.5-23.5T400-480q0-23 11-41t29-28v-86q-52 14-86 56.5T320-480q0 66 47 113t113 47q66 0 113-47t47-113q0-36-14.5-66.5T586-600l57-57q35 33 56 78.5t21 98.5q0 100-70 170t-170 70q-100 0-170-70t-70-170q0-90 57-156.5T440-717v-81q-119 15-199.5 105T160-480q0 134 93 227t227 93q134 0 227-93t93-227q0-69-27-129t-74-104l57-57q57 55 90.5 129.5T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z")
        div.flex.a-center.gap-10 Monitor
          vIcon.size-8(name="arrow_drop_down" size="8")
      client-only
        vDropdownMenu(
          :menu="filtersMenu"
          @action="filtersAction"
          :anchor='"track"'
          :open="isFilterMenuOpen"
          @close="handleMenuClose"
          :width="'187'"
        )
      md-outlined-button(
        v-tooltip="'Add selected companies to list'"
        :disabled="!selected.length"
        @click="$setPopup('add-to-watchlist', selected)")
        md-icon(slot="icon")
          svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
            path(d="M200-120v-640q0-33 23.5-56.5T280-840h240v80H280v518l200-86 200 86v-278h80v400L480-240 200-120Zm80-640h240-240Zm400 160v-80h-80v-80h80v-80h80v80h80v80h-80v80h-80Z")
        | Save
      nuxt-link(:to="!selected.length ? '#' : localePath('/companies/export/')")
        md-outlined-button(
          v-tooltip="'Export selected companies to file'"
          :disabled="!selected.length"
        )
          md-icon(slot="icon")
            svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
                path(d="M480-320 280-520l56-58 104 104v-326h80v326l104-104 56 58-200 200ZM240-160q-33 0-56.5-23.5T160-240v-120h80v120h480v-120h80v120q0 33-23.5 56.5T720-160H240Z")
          | Export
      md-outlined-button(
        v-if="entityType !== 'member'"
        v-tooltip="'Find employees of selected companies'"
        :disabled="true"
        @click="$setPopup('add-to-watchlist', selected)")
        md-icon(slot="icon")
            svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
              path(d="M440-480q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47Zm0-80q33 0 56.5-23.5T520-640q0-33-23.5-56.5T440-720q-33 0-56.5 23.5T360-640q0 33 23.5 56.5T440-560ZM884-20 756-148q-21 12-45 20t-51 8q-75 0-127.5-52.5T480-300q0-75 52.5-127.5T660-480q75 0 127.5 52.5T840-300q0 27-8 51t-20 45L940-76l-56 56ZM660-200q42 0 71-29t29-71q0-42-29-71t-71-29q-42 0-71 29t-29 71q0 42 29 71t71 29Zm-540 40v-111q0-34 17-63t47-44q51-26 115-44t142-18q-12 18-20.5 38.5T407-359q-60 5-107 20.5T221-306q-10 5-15.5 14.5T200-271v31h207q5 22 13.5 42t20.5 38H120Zm320-480Zm-33 400Z")
        | Find people
      //- ComparisonSelect.mr-auto(:disabled="!selected.length" @addToComparison="addToComparison")
      //- vButton.mr-auto(v-tooltip="'Share'" theme="white" icon="share" @click="$setPopup('share')") Share
      //- vSelect.ml-30(
      //-   v-tooltip="'Select records to show'"
      //-   v-model="table.count"
      //-   size="small"
      //-   theme="white"
      //-   stable
      //-   single
      //-   :options="counts")
      //- vSelect(
      //-   v-tooltip="'Select sort order'"
      //-   v-model="table.sort"
      //-   icon="sort"
      //-   size="small"
      //-   theme="white"
      //-   placeholder="Sort"
      //-   stable
      //-   single
      //-   :has-search-input="false"
      //-   :options="sorts")
      .ml-auto
        ToggleButton(
          :onClickFirst="firstToggleBtnMethod"
          :onClickSecond="secondToggleBtnMethod"
        )
      //- nuxt-link(:to="localePath('/companies/settings/')")
      nuxt-link(:to="localePath('/companies/settings/')")
        md-icon-button.icon-btn(v-tooltip="'Manage table settings'" size="20")
          md-icon
            svg(xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="currentColor")
              path(d="m403-96-22-114q-23-9-44.5-21T296-259l-110 37-77-133 87-76q-2-12-3-24t-1-25q0-13 1-25t3-24l-87-76 77-133 110 37q19-16 40.5-28t44.5-21l22-114h154l22 114q23 9 44.5 21t40.5 28l110-37 77 133-87 76q2 12 3 24t1 25q0 13-1 25t-3 24l87 76-77 133-110-37q-19 16-40.5 28T579-210L557-96H403Zm77-240q60 0 102-42t42-102q0-60-42-102t-102-42q-60 0-102 42t-42 102q0 60 42 102t102 42Z")

    .w-100.overflow-x-auto
      vTable(
        ref="table"
        v-model="selected"
        :items="entities"
        :isLoading="isLoading"
        :page="page"
        :count="Number(table.count)"
        :renderType="renderType"
        :entityType="entityType"
        @changePage="changePage($event), getItems()"
        @selectForm="selectForm = $event")
</template>

<script>
import ComparisonSelect from '@/components/pages/comparison/comparison-select.vue'
import Search from '@/components/pages/entities/search.vue'
import ToggleButton from '@/components/common/toggleButton.vue'
import getStatisticsKey from '@/helpers/logic/statistics/get-statistics-key'
import computeFilters from '@/helpers/logic/util/compute-filters'
import tabsData from '@/helpers/data/static/tabs'
import Breadcrumbs from '@/components/common/breadcrumbs.vue'

import staticData from './static-data'
import getSearchData from './get-search-data/get-search-data'
import getBreadcrumbs from './get-breadcrumbs/get-breadcrumbs'
import getSearchHead from './get-search-head'
import { buildFilterParams } from '~/helpers/filters'

export default {
  name: 'SearchPage',
  components: {
    Search,
    ComparisonSelect,
    ToggleButton,
    Breadcrumbs
  },
  beforeRouteLeave(to, from, next) {
    this.$setTemporal({
      type: this.selectForm.type,
      count: this.selectForm.count,
      items: this.selected.length ? this.selected : this.entities,
      params: { ...this.parameters }
    })
    next()
  },
  validate({ params, getRouteBaseName, redirect }) {
    const routeName = getRouteBaseName()
    const { jurisdictionUri, daysUri } = params
    if (
      routeName === '/companies/search/f/jurisdiction-{location_uri}-{location_id}/' &&
      jurisdictionUri === 'undefined'
    )
      redirect('/404')
    else if (
      routeName === '/companies/search/f/newly-registered-{n}-days/' &&
      !['3', '7', '14', '30'].includes(daysUri)
    )
      redirect('/404')
    else if (
      routeName ===
        '/companies/search/f/newly-registered-{n}-days-address-{location_uri}-{location_id}/' &&
      !['3', '7', '14', '30'].includes(daysUri)
    )
      redirect('/404')
    return true
  },
  async asyncData({
    $api,
    store,
    $entity,
    params,
    query: { q, page },
    getRouteBaseName,
    $replaceMatch,
    redirect
  }) {
    const routeName = getRouteBaseName()
    if (!routeName.includes('/search/')) return redirect(`${routeName}search/`)
    const entity = $entity()
    const { type: entityType } = entity

    if (entityType === 'legal_entity') {
      await store.dispatch('search/getFilters', entityType).catch(() => {})
    }

    const { counts, sorts } = staticData
    const output = {
      routeName,
      entityType,
      counts,
      sorts: sorts[entityType],
      page: 1,
      table: {
        count: '50',
        sort: ''
      },
      selectForm: { type: null, count: 50 },
      isLoading: false,
      filterParams: {},
      selected: []
    }
    const storeState = store.state
    const resFilters = storeState.search.resFilters.legal_entity
    const statisticKey = getStatisticsKey(params)
    const { parameters, searchOptions } = await getSearchData({
      routeName,
      entityType,
      params,
      resFilters,
      $api
    })

    store.commit('search/setOptions', searchOptions)
    store.commit('search/setParameters', parameters)

    await store.dispatch('statistics/getStatistics', {
      routeName,
      entityType,
      key: statisticKey,
      params: parameters
    })

    if (page) output.page = page

    // const parameters = {
    // arrays: 'le_legal_entities|le_members'
    // arrays: 'le_legal_entities|le_identifiers'
    // arrays: 'le_legal_entities'
    // }

    output.parameters = parameters
    output.breadcrumbs = getBreadcrumbs(routeName, entity, $replaceMatch)
    output.entities = []
    output.renderType = entityType === 'member' ? 'search_connections' : 'search'

    return output
  },
  data() {
    return {
      tabs: tabsData,
      isFilterMenuOpen: false,
      filtersChangedDebounce: null
    }
  },
  head() {
    return getSearchHead({
      routeName: this.routeName,
      $siteConfig: this.$siteConfig,
      $i18n: this.$i18n,
      $route: this.$route,
      $replaceMatch: this.$replaceMatch
    })
  },
  computed: {
    isSidebarShow() {
      return this.$store.state.isSidebarShow
    },
    filtersMenu() {
      const menu = {
        legal_entity: [
          [
            {
              label: 'Monitor new companies',
              action: 'Monitor new companies',
              tooltip: 'Monitor new companies by specified parameters'
            },
            {
              label: 'Monitor updates',
              action: 'Monitor updates',
              tooltip: 'Monitor updates of selected companies',
              disabled: !this.selected.length
            }
          ]
        ],
        member: [
          [
            {
              label: 'Monitor new connections',
              action: 'Monitor new connections',
              tooltip: 'Monitor new connections by specified parameters'
            }
          ]
        ]
      }

      return menu[this.entityType]
    }
  },
  watch: {
    table: {
      deep: true,
      handler() {
        this.changePage(1)
        this.getItems()
      }
    },
    '$route.query': {
      deep: true,
      handler({ q: newQ }, { q: oldQ }) {
        if (newQ !== oldQ) {
          this.changePage(1)
          this.getItems()
        }
      }
    }
  },
  mounted() {
    this.getItems()
  },
  methods: {
    openSideSheet() {
      this.$store.commit('toggleSidebar')
    },
    // openSideSheet() {
    //   this.$store.commit('setSideSheet', 'search')
    // },
    addToComparison() {
      const entity = this.$entities[this.entityType]

      console.log('this.selected', this.selected)
      if (this.selected) this.$store.commit(
        'comparison/addItems',
        this.selected.map((a) => entity.getID(a))
      )
    },
    filtersChanged() {
      if (this.filtersChangedDebounce) clearTimeout(this.filtersChangedDebounce)
      this.filtersChangedDebounce = setTimeout(() => {
        const stateFilters = this.$store.state.filters?.[this.entityType] || {}
        this.filterParams = buildFilterParams(stateFilters)
        this.changePage(1)
        this.getItems()
      }, 500)
    },
    changePage(page) {
      // this.$util.scrollTo('top', this.$refs.table)
      if (this.page !== page) {
        const { q } = this.$route.query
        const query = { page }
        if (this.$route.query) query.q = q
        this.page = page
        this.$router.replace({
          path: this.$route.path,
          query
        })
      }
    },
    getItems() {
      const { count, sort } = this.table
      const { q } = this.$route.query
      const params = {
        ...computeFilters(this.filterParams),
        ...this.parameters
      }

      if (this.page !== 1) params.page = this.page
      if (sort) params.sort = sort

      if (this.entityType === 'legal_entity') {
        if (count !== '50') params['count[type%3Dle_legal_entities]'] = count
        if (q) params['le_le_q[accuracy%3D]'] = q
      } else if (this.entityType === 'member') {
        if (count !== '50') params['count[type%3Dle_members]'] = count
      }
      for (const param in params) {
        if (params[param] === 'empty') params[param] = ''
      }

      this.isLoading = true
      this.$store
        .dispatch(`search/${this.$entity().getItems}`, { params })
        .then((res) => (this.entities = res))
        .catch((err) => console.log('err', err))
        .finally(() => (this.isLoading = false))
    },
    firstToggleBtnMethod() {
      return
    },
    secondToggleBtnMethod() {
      return
    },
    toggleFilterMenu() {
      this.isFilterMenuOpen = !this.isFilterMenuOpen
    },
    handleMenuClose() {
      this.isFilterMenuOpen = false
    },
    filtersAction(action) {
      this.option = action
    }
  }
}
</script>

<style scoped>
md-tabs {
  width: max-content;
  @media (max-width: 768px) {
    width: 100%;
  }
}
md-tabs::part(divider) {
  display: none;
}
.tabs-container {
  position: relative;
}

.tabs-container::after {
  position: absolute;
  bottom: 0;
  left: 0;
  z-index: 1;
  width: 100%;
  height: 1px;
  background: #cac4d0;
  content: '';
}

.header-container {
  padding: 20px 23px 7px 20px;
}

.header-container h1 {
  font-size: 25px;
  letter-spacing: 1.1px;
  @media (max-width: 768px) {
    font-size: 23px;
  }
}
md-icon.bread-crumbs {
  color: var(--color-gray-4);
}
md-outlined-button {
  --md-outlined-button-label-text-color: var(--color-gray-5);
  --md-outlined-button-hover-label-text-color: var(--color-gray-5);
  --md-outlined-button-pressed-label-text-color: var(--color-gray-5);
  --md-outlined-button-focus-label-text-color: var(--color-gray-5);
  --md-outlined-button-icon-color: var(--color-gray-5);
  --md-outlined-button-hover-icon-color: var(--color-gray-5);
  --md-outlined-button-pressed-icon-color: var(--color-gray-5);
  --md-outlined-button-focus-icon-color: var(--color-gray-5);
  padding: 0px 22px 0 15px;
}
md-filled-tonal-icon-button {
  /* --md-filled-tonal-icon-button-container-color: var(--color-blue-6); */
  --md-filled-tonal-icon-button-icon-color: var(--color-gray-5);
}
md-icon-button.tab-btn {
  min-width: 40px;
  max-width: 40px;
  min-height: 40px;
}
md-icon-button.icon-btn {
  --md-icon-button-icon-size: 20px;
}
</style>
