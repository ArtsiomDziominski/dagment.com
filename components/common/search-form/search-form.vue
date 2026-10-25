<template lang="pug">
.search-form-component(v-outside="() => (isOpen = false)" :class="classes" tabindex="0")
  .selected(@click.self="isOpen = true" @keydown.enter="submit")
    input(
      :value="q"
      :placeholder="placeholder"
      @input="q = $event.target.value"
      @click="isOpen = true"
    )
    .search-type-select(v-if="config.options.length")
      vSelect.mr-5.ml-5(
        v-model="selectedIndex"
        single
        stable
        size="tiny"
        :options="config.options"
        @change="selectChanged"
      )
    button.search-button(@click="submit")
      vIcon.transition(name="search" :size="size === '1' ? '24' : '16'")

  .suggestion-container.flex.column(v-if="isOpen")
    .options-list.flex.column(v-if="options.length")
      template(v-for="option in options")
        .option.flex.a-center.j-between.c-pointer(
          v-if="option.href"
          @click="() => (q = option.name)"
        )
          div(v-html="option.html || option.name")
          .rect-buttons
            .btn(v-tooltip="'Edit search query'")
              vIcon(name="edit" size="12" @click="() => (q = option.name)")
            a.btn.c-pointer(
              v-tooltip="'Open in new window'"
              :href="localePath(option.href)"
              @click.prevent="openInNewWindow(option)"
            )
              vIcon(name="open_in_new" size="12")
        .option.c-pointer(v-else-if="option.query" @click="() => (q = option.query)")
          div(v-html="option.html || option.name")
        .option-title(v-else) {{ option }}

    .suggestion.flex.c-pointer(@click="submit")
      vIcon.icon.mr-10.transition(name="help" size="24")
      .flex.column
        .mb-5.color-dark-1.fz-14.fw-700 {{ q ? `"${q}"` : placeholder }}
        .fz-13.color-gray-1 To find exact match
</template>

<script>
import getSearchFormConfig from './get-search-form-config'
import getSearchFormParameters from './get-search-form-parameters'

import util from '@/helpers/logic/util/util'

export default {
  name: 'SearchForm',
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
    config: ({ routeName, entityType, $replaceMatch }) =>
      getSearchFormConfig(routeName, entityType, $replaceMatch),
    parameters: ({ routeName, $store }) => getSearchFormParameters(routeName, $store),
    user: ({ $store }) => $store.state.auth.user,
    placeholder: ({ config, selectedIndex }) => config.placeholders[selectedIndex],
    classes: ({ size, disabled }) => [
      {
        [`size-${size}`]: size,
        disabled
      }
    ],
    options() {
      let output = []

      if (this.items?.length) output = ['Quick search', ...this.items.slice(0, 5)]
      if (
        !['/companies/monitoring/updates/', 'info-page'].includes(this.routeName) &&
        this.searchHistory?.length
      )
        output = [
          ...output,
          'Search history',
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
    $route() {
      this.items = []
      this.selectedIndex = 0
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

      let params = { count: 7 }

      if (this.routeName === 'info-page') {
        await this.$api('getHelpimiTopics', {
          params: {
            'q[accuracy=]': q,
            project_id: this.$siteConfig.HELPIMI_SITE_ID,
            count: 7,
            status: 'active'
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
        // let params = {
        //   // arrays: 'le_le_names'
        //   count: 7,
        //   'le_le_q[accuracy=]': this.q.trim()
        // }
        params['le_le_q[accuracy=]'] = q
        if (this.config.options.length && this.selectedIndex === 0) {
          params = { ...params, ...this.parameters }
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
        href: this.$entities.legal_entity.profileHref(item),
        name: item.legal_entities.name
      }))
    }
  }
}
</script>
