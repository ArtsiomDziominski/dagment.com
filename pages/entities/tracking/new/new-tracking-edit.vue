<template lang="pug">
NewTrackingAddEdit(
  :initial-values="initialValues"
  :entity-type="entityType"
  :breadcrumbs="breadcrumbs"
  :submit-button="submitButton"
  @submit="submit"
)
</template>

<script>
import NewTrackingAddEdit from '@/components/pages/entities/new-tracking-add-edit.vue'

export default {
  name: 'NewTrackingEdit',
  components: {
    NewTrackingAddEdit
  },
  async asyncData({ $api, params, $entity }) {
    const entityType = $entity().type
    const { number } = params
    const id = number
    const item = await $api('getOneNewTrack', { id })
      .then((res) => {
        let settings

        // TODO: Temporary solution, while settings with errors
        try {
          settings = JSON.parse(res.data.settings)
        } catch (error) {
          settings = {}
        }

        for (const key in settings) {
          const value = settings[key]
          if (value.includes('|'))
            settings[key] = value.split('|').map((a) => (isNaN(Number(a)) ? a : Number(a)))
        }

        return { ...res.data, settings }
      })
      .catch(() => {})

    return {
      id,
      entityType,
      initialValues: {
        name: item.name,
        settings: item.settings
      },
      meta: {
        title: `Edit monitoring — ${item.name}`,
        description: `Edit monitoring ${item.name}. Update monitoring settings`
      },
      submitButton: {
        icon: 'check_circle',
        label: 'Save tracking',
        tooltip: 'Save tracking',
        disabled: false
      },
      breadcrumbs: [
        {
          name: 'Companies',
          href: '/companies/search/'
        },
        {
          name: 'New companies',
          href: '/companies/monitoring/new/'
        },
        'Edit monitoring'
      ]
    }
  },
  head() {
    const { title, description } = this.meta
    const link = `${this.$siteConfig.SITE_URL}${this.$route.path}`
    const { locale } = this.$i18n
    return {
      title,
      link: [
        { hid: 'rel:canonical', rel: 'canonical', href: link },
        { hid: 'rel:alternate', rel: 'alternate', hreflang: locale, href: link }
      ],
      meta: [
        { hid: 'og:title', name: 'og:title', content: title },
        { hid: 'description', name: 'description', content: description },
        { hid: 'og:description', name: 'og:description', content: description },
        { hid: 'og:url', name: 'og:url', content: link }
      ]
    }
  },
  methods: {
    submit({ name, settings }) {
      this.$api('patchNewTrackings', {
        id: this.id,
        data: {
          type: this.entityType,
          name,
          settings
        }
      })
        .then(() => {
          this.$setNotice('success', 'Monitoring was successully updated!')
          setTimeout(() => {
            this.$router.push(this.localePath(`/companies/monitoring/new/`))
          }, 1000)
        })
        .catch(() => {
          this.$setNotice('error', 'Something went wrong!')
        })
    }
  }
}
</script>
