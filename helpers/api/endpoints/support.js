export default {
  BASE_URL: 'https://api.helpimi.com/v1',
  endpoints: {
    getSupportTopics: '/public/support_topics',
    postSupportTopics: '/public/support_topics',
    getOneSupportTopic: '/public/support_topics/:id',
    postSupportTopicMessage: '/public/support_topics/:id/support_messages'
  }
}
