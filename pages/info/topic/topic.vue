<template lang="pug">
.info-page-component.flex.flex-1
  Sidebar(type="sticky" :has-navigation="false")
    .sidebar-col.bd-r(v-if="parent")
      .sticky-col.flex.column
        .sidebar-title.c-pointer(@click="$router.push(localePath(parent.href))")
          div {{ parent.name }}
          vIcon(name="chevron_left")
        nuxt-link.sidebar-menu-item(
          v-for="(item, index) in parent.childs"
          :key="index"
          :to="localePath(item.href)"
          exact-active-class="active"
        ) {{ item.name }}

  .info-container.flex.column.flex-1.pb-100
    .flex.column.p-30.pb-0
      Breadcrumbs.mb-20(:list="breadcrumbs")
      h2.fz-24.mb-30 {{ topic.name }}

    .px-30.mb-80(v-if="topic.text")
      .current-topic-html(v-html="topic.text" @click="topicClick")

    .px-30.mb-80(v-if="childs.length")
      .mb-16.fw-700.fz-20(v-if="topic.text") Related articles
      .home-grid-container.mt-5.mb-80
        HomeGridItem(
          v-for="(item, index) in childs"
          :key="index"
          :config="item"
          :index="index"
          :localePath="localePath"
          :colors="[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 6, 13, 3, 14]"
        )
</template>

<script>
import parseInfoHtml from './parse-info-html'
import Sidebar from '@/components/global/sidebar/sidebar.vue'
import Breadcrumbs from '@/components/common/breadcrumbs.vue'
import HomeGridItem from '@/components/pages/home/home-grid-item.vue'

export default {
  name: 'Topic',
  components: {
    Sidebar,
    Breadcrumbs,
    HomeGridItem
  },
  async asyncData({ $api, store, $siteConfig, params }) {
    await store.dispatch('support/getSupportToken').catch(() => {})
    const allTopics = await store.dispatch('helpimi/getTopics').catch(() => {})
    const topics = [...allTopics]
    const id = params.uri.split('-').pop()

    const topic = await $api('getHelpimiTopic', {
      id,
      params: {
        project_id: $siteConfig.HELPIMI_SITE_ID,
        arrays: 'translations|kb_child_topics'
      }
    })
      .then(({ data }) => {
        const storeTopic = topics.find((a) => Number(a.id) === Number(data.id))
        const childIds = data.kb_child_topics?.map((a) => Number(a.id)) || []
        const result = {
          ...storeTopic,
          ...data,
          ...data.translations[0],
          kb_child_topics: topics.filter((a) => childIds.includes(Number(a.id)))
        }
        result.text = parseInfoHtml(result.text)
        return result
      })
      .catch(() => {})

    return { topic, topics }
  },
  head() {
    const { meta_title, meta_description } = this.topic
    const link = `${this.$siteConfig.SITE_URL}${this.$route.path}`
    const { locale } = this.$i18n
    const title = `${meta_title} — Knowledge Base`

    return {
      title,
      link: [
        { hid: 'rel:canonical', rel: 'canonical', href: link },
        { hid: 'rel:alternate', rel: 'alternate', hreflang: locale, href: link }
      ],
      meta: [
        { hid: 'og:title', name: 'og:title', content: title },
        { hid: 'description', name: 'description', content: meta_description },
        { hid: 'og:description', name: 'og:description', content: meta_description },
        { hid: 'og:url', name: 'og:url', content: link }
      ]
    }
  },
  computed: {
    name: ({ topic }) => topic.name,
    childs: ({ topic }) => topic.kb_child_topics || [],
    parent: ({ topic, topics }) => {
      const allTopics = [...topics]
      const parent = topic.parent_topic || {
        name: 'Knowledge base'
      }
      let childs = []

      if (parent.name === 'Knowledge base') {
        childs = allTopics.filter((a) => !a.parent_topic)
      } else if (parent) {
        childs = parent.kb_child_topics
          .map((a) => allTopics.find((b) => Number(b.id) === Number(a.id)) || null)
          .filter((a) => a)
      } else childs = []

      return { ...parent, childs }
    },
    breadcrumbs() {
      const array = []
      let current = this.topic
      let hasParentTopic = true

      while (hasParentTopic) {
        const { parent_topic } = current
        if (parent_topic) {
          array.push({ name: parent_topic.name, href: parent_topic.href })
          current = parent_topic
        } else {
          hasParentTopic = false
        }
      }

      return [
        {
          name: 'Knowledge base',
          href: '/info/'
        },
        ...array.reverse(),
        this.name
      ]
    }
  },
  methods: {
    topicClick({ target }) {
      if (target?.classList?.contains('clickable')) target.classList.toggle('hide')
    }
  }
}
</script>
