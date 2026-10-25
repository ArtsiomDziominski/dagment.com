<template lang="pug">
.d-contents
  Breadcrumbs.mb-30(:list="breadcrumbs" mobile-menu-button)
  .current-support-ticket-component.flex.column.bg-light-1.p-30(v-if="topic")
    .message.mb-20(
      v-for="({ user_type, message, created_at }, index) in topic.support_messages"
      :key="index"
      :class="`type-${user_type}`"
    )
      .text {{ message }}
      .date.flex.column.gap-5
        .ws-nowrap.fw-700.mr-10 {{ user_type === 'user' ? 'You' : supportName }}
        .ws-nowrap {{ created_at }}

    .flex.column
      .fw-700.mb-15 New message
      vTextArea.mb-25(v-model="message" :rows="4" label="Enter your message")
      .flex.j-between
        vButton(theme="blue" size="1" icon="add" @click="send") Send message
        vButton(theme="white" size="1" :to="localePath('/dashboard/support/')") Cancel
</template>

<script>
import Breadcrumbs from '@/components/common/breadcrumbs.vue'

export default {
  name: 'DashboardSupportNumber',
  components: {
    Breadcrumbs
  },
  async asyncData({ $api, store, params }) {
    const topics = await $api('getSupportTopics')
      .then((res) => res.data)
      .catch(() => {})
    let topic = topics.find((e) => Number(e.number) === Number(params.number))

    if (!topic) {
      return {
        topic
      }
    }

    topic = await $api('getOneSupportTopic', {
      id: topic.id
    })
      .then((res) => res.data)
      .catch(() => {})

    return {
      topic
    }
  },
  data() {
    return {
      breadcrumbs: null,
      supportName: `${this.$siteConfig.SITE_NAME(true)} Support`,
      message: ''
    }
  },
  created() {
    this.breadcrumbs = [
      {
        name: 'Dashboard',
        href: '/dashboard/'
      },
      {
        name: 'Support',
        href: '/dashboard/support/'
      },
      this.topic.name
    ]
  },
  methods: {
    send() {
      if (!this.message) {
        return
      }
      this.$api('postSupportTopicMessage', {
        id: this.topic.id,
        data: {
          message: this.message.replace(/[<>;"]/gi, '')
        }
      })
        .then(() =>
          this.$api('getOneSupportTopic', {
            id: this.topic.id
          })
        )
        .then((res) => {
          this.message = ''
          this.topic = res.data
        })
        .catch(() => {})
    }
  }
}
</script>
