<template lang="pug">
.search-form-header-component(v-outside="close" :class="classes" tabindex="0")
  .selected(@keydown.enter="submit")
    md-icon-button(v-if="isFocus" @click="close")
      md-icon
        svg(mlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
          path(d="m313-440 224 224-57 56-320-320 320-320 57 56-224 224h487v80H313Z")
    HeaderMenu(v-else)

    input(
      :value="q"
      placeholder="Search"
      @focus="isFocus = true"
      @input="q = $event.target.value"
      @click="isOpen = true")

    md-icon-button(@click="submit")
      md-icon
        svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currencColor")
          path(d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z")

  .suggestions-container.flex.column(v-if="isOpen && options.length")
    .suggestions-list.flex.column
      .suggestions-item.flex.a-center.j-between.c-pointer(
        v-for="item in options"
        :key="item.id"
        @click="handleClick(item)")
        nuxt-link.flex.a-center.gap-16.w-100.p-16(v-if="item.suggestType === 'suggest'" :to="localePath(item.href)")
          .flag(v-html="item.flag")
          .flex.column
            .suggestions-name {{ item.name }}
            .suggestions-description {{ item.jurisdictionStatus }}
          vIcon.ml-auto(name="open_in_new" size="20")
        div(v-else-if="item.type === 'history'")
</template>

<script>
import HeaderMenu from '@/components/global/header/header-menu.vue'

import util from '@/helpers/logic/util/util'

export default {
  name: 'SearchFormHeader',
  components: {
    HeaderMenu
  },
  props: {
    size: {
      type: String,
      default: '1'
    },
    disabled: Boolean
  },
  data() {
    return {
      q: '',
      isFocus: false,
      isOpen: false,
      items: [],
      selectedIndex: 0,
      searchHistory: []
    }
  },
  computed: {
    routeName() {
      const routeName = this.getRouteBaseName()
      const infoRoutes = ['/info/', '/info/pages/:uri/']
      if (routeName && infoRoutes.includes(routeName)) return 'info-page'
      return routeName
    },
    entityType: ({ $entity }) => $entity().type,
    user: ({ $store }) => $store.state.auth.user,
    classes: ({ isOpen, disabled, options }) => ({
      open: isOpen && options.length,
      disabled
    }),
    options() {
      let output = []

      if (this.items?.length) output = this.items.slice(0, 5)
      if (
        !['/companies/monitoring/updates/', 'info-page'].includes(this.routeName) &&
        this.searchHistory?.length
      )
        output = [
          ...output,
          ...this.searchHistory.slice(0, 5).map((a) => ({ ...a, name: a.query }))
        ]
      if (this.q) {
        const regex = new RegExp(this.q, 'gi')
        output = output.map((a) =>
          a.name ? { ...a, html: a.name.replace(regex, '<b class="c-blue fw-400">$&</b>') } : a
        )
      }

      return output
    }
  },
  watch: {
    $route(newRoute) {
      this.items = []

      if (newRoute.fullPath.includes('/details/')) {
        this.q = ''
      }
    },
    q() {
      this.sendRequest()
    },
    user() {
      this.getSearchHistory()
    }
  },
  created() {
    if (this.$route.query.q) {
      this.q = this.$route.query.q
      this.sendRequest()
    }
    this.getSearchHistory()
  },
  methods: {
    getSearchHistory() {
      this.$api('getSearchHistory', {
        params: {
          types: 'legal_entity',
          sort: '-created_at',
          count: 7
        }
      })
        .then((res) => (this.searchHistory = res.data))
        .catch(() => {})
    },
    openInNewWindow({ href, name }) {
      this.postSearchHistory(name)
      window.open(this.localePath(href), '_blank')
    },
    submit() {
      this.postSearchHistory(this.q)
      this.isOpen = false

      if (this.routeName === 'info-page') return this.sendRequest()

      const defaultRoutes = {
        legal_entity: '/companies/search/',
        member: '/connections/search/',
        real_estate: '/real-estate/search/'
      }
      const isSearchRoute = this.routeName.includes('/search/')

      if (isSearchRoute) {
        const { q, page } = this.$route.query
        const isFirstPage = !page || page === '1'
        if (q === this.q && isFirstPage) {
          this.$router.replace({
            path: this.$route.path,
            query: {
              page: 1,
              q: this.q
            }
          })
        } else this.$router.push(this.localePath(`${this.$route.path}?q=${this.q}`))
      } else this.$router.push(this.localePath(`${defaultRoutes.legal_entity}?q=${this.q}`))
    },
    selectChanged() {
      this.items = []
      this.sendRequest()
    },
    postSearchHistory(query) {
      if (!query || this.routeName === 'info-page') return
      this.$api('postSearchHistory', {
        data: {
          type: 'legal_entity',
          query
        }
      }).catch(() => {})
    },
    sendRequest: util.debounce(async function () {
      // const entity = this.$entity()
      const q = this.q.trim()
      if (q.length < 3) return

      if (this.routeName === 'info-page') {
        await this.$api('getHelpimiTopics', {
          params: {
            // 'q[accuracy=]': q,
            // project_id: this.$siteConfig.HELPIMI_SITE_ID,
            // count: 7,
            // status: 'active',
          }
        })
          .then((res) => (this.items = res.data))
          .catch(() => {})
      }
      // else if (entity?.type === 'member') {i
      //   params['le_le_q[accuracy=]'] = q
      //   if (this.config.options.length > 1 && this.selectedIndex === 0) {
      //     params = { ...params, ...this.config.params }
      //   }
      //   await this.$api('getMembers', {
      //     params
      //   })
      //     .then(({ data }) => (this.items = this.computeItems(data)))
      //     .catch(() => {})
      // }
      else {
        const params = {
          ['le_le_q[accuracy=]']: q,
          ['count[type=le_legal_entities]']: 5,
          arrays: 'le_le_names'
        }
        await this.$api('getLegalEntities', {
          params
        })
          .then(({ data }) => (this.items = this.computeItems(data)))
          .catch(() => {})
      }
    }, 300),
    computeItems(items = []) {
      return items.map((item) => ({
        suggestType: 'suggest',
        flag: item.flag,
        href: this.$entities.legal_entity.profileHref(item),
        name: item.legal_entities.name,
        jurisdictionStatus: [
          item.legal_entities.registry_location_name,
          item.legal_entities.status_text
        ]
          .filter(Boolean)
          .join(' - ')
      }))
    },
    close() {
      this.isFocus = false
      this.isOpen = false
    },
    handleClick(item) {
      const routeName = this.getRouteBaseName()
      const isSearchRoute = routeName.includes('/details/')

      if (isSearchRoute) {
        this.q = ''
      } else {
        this.q = item.name
      }
      this.isOpen = false
    }
  }
}
</script>
