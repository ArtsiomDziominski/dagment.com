<template lang="pug">
.flex
  Sidebar(type="sticky")
    DetailsSidebar(:sections="sections")
  .grow.overflow-x-auto
    DetailsRender(
      :profile="profile"
      :configs="configs"
      :is-purchased="isPurchased"
      :is-advanced="profile.isAdvancedProfile"
      :breadcrumbs="breadcrumbs"
    )
    //- DetailsSimilar(:items="similar.items" :headers="similar.headers" :entityType="entityType")
</template>

<script>
import Breadcrumbs from '@/components/common/breadcrumbs.vue'
import Sidebar from '@/components/global/sidebar/sidebar.vue'
import DetailsSidebar from '@/components/global/sidebar/menu/details-sidebar.vue'
import DetailsRender from '@/components/pages/details/details-render.vue'
import DetailsSimilar from '@/components/pages/details/details-similar.vue'

import detailsSidebarConfig from './sidebar-menu-config/details-sidebar-config'
import getDetailsConfigs from '@/helpers/render/details/get-details-configs'

import legalEntitiesTableHeaders from '@/helpers/data/table-headers/legal-entity'

export default {
  name: 'DetailsPage',
  components: {
    Sidebar,
    DetailsSidebar,
    Breadcrumbs,
    DetailsRender,
    DetailsSimilar
  },
  async asyncData({ $api, params, store, $entity, $util, error }) {
    const entityType = $entity().type
    const [profileId] = params.uri.split('-').slice(-1)
    const arrays = [
      'le_legal_entities',
      'le_contacts',
      'le_events',
      'le_documents',
      'le_shares',
      'le_members',
      'le_mergers_and_acquisitions',
      'le_identifiers',
      // 're_real_estate',
      'le_accounting',
      'le_taxes',
      'le_facilities',
      'le_permits',
      'le_branches',
      'le_bank_accounts',
      'le_products_and_services',
      'le_liabilities',
      'le_transactions',
      'le_inspections_and_violations'
    ]
    const profile = await $api('getLegalEntities', {
      params: {
        le_le_id: profileId,
        arrays: arrays.join('|'),
        ...Object.fromEntries(arrays.map((a) => [`count[type=${a}]`, 11]))
        // 'le_legal_entities,le_contacts,le_events,le_documents,le_shares,le_mergers_and_acquisitions,le_identifiers'
      }
    })
      .then((res) => res.data[0])
      .catch((err) => {
        console.log(err)
        return null
      })

    if (!profile) {
      error({ statusCode: 404, message: 'Company not found' })
      return
    }

    await store.dispatch('search/getFilters', 'legal_entity').catch(() => {})

    let participants = []
    let locations = []

    const { participantsIds, locationsIds } = profile
    if (participantsIds?.length) {
      participants = await $api('getLegalEntities', {
        params: {
          le_le_id: participantsIds.join('|')
        }
      })
        .then((res) => res.data)
        .catch(() => {})
    }
    if (locationsIds?.length) {
      // TODO: commented while uno send error
      locations = []
      // locations = await $api('getLocations', {
      //   params: {
      //     id: locationsIds.filter((v, i, a) => a.indexOf(v) === i).join('|'),
      //     arrays: 'translations|aliases|parent_locations'
      //   }
      // })
      //   .then((res) => res.data)
      //   .catch(() => {})
    }

    const { legal_entities } = profile
    const { name, registry_location_id, registry_location_name, registry_location_uri } =
      legal_entities
    const configs = getDetailsConfigs(profile, store)
    const configsNames = configs.map((a) => a.name)
    const sections = detailsSidebarConfig(entityType)
      .map((a) =>
        a.children ? { ...a, children: a.children.filter((b) => configsNames.includes(b)) } : a
      )
      .filter((a) => (a.children ? a.children.length : configsNames.includes(a.name)))

    store.commit('setCompanyName', name)

    return {
      profileId,
      configs,
      profile: { ...profile, participants, locations },
      name,
      sections,
      entityType,
      similar: {
        items: [],
        headers: [
          'Legal name',
          'Company number',
          'Status',
          'Jurisdiction',
          'Registration date'
        ].map((a) => ({ name: a, id: legalEntitiesTableHeaders[a] }))
      },
      breadcrumbs: [
        {
          name: 'Companies',
          title: 'Search companies',
          href: '/companies/search/'
        },
        {
          name: registry_location_name,
          title: `Search companies in ${registry_location_name}`,
          href: `/companies/search/f/jurisdiction-${registry_location_uri}-${registry_location_id}/`
        },
        name
      ]
    }
  },
  head() {
    const { legal_entities } = this.profile
    const { name, original_identification_number, registry_location_name } = legal_entities
    const title = `${name} company profile (${original_identification_number})`
    // const title = `${name} ${original_identification_number} (${registry_location_name}) — Check ${name} company online`
    const description = `${name} comprehensive online check. Real-time and historical ${name} registered in ${registry_location_name} business data.`
    // const description = `Check ${name} company online. Up-to-date and historical ${name} (${registry_location_name}) business data. Download ${name} PDF profile.`
    const link = `${this.$siteConfig.SITE_URL}${this.$route.path}`
    const { locale } = this.$i18n

    return {
      title,
      // link: [
      //   { hid: 'rel:canonical', rel: 'canonical', href: link },
      //   { hid: 'rel:alternate', rel: 'alternate', hreflang: locale, href: link }
      // ],
      meta: [
        { property: 'og:title', name: 'og:title', content: title },
        { property: 'description', name: 'description', content: description },
        { property: 'og:description', name: 'og:description', content: description },
        { property: 'og:url', name: 'og:url', content: link }
      ]
    }
  },
  computed: {
    isPurchased: ({ profile, $store, $entities }) => {
      const entity = $entities.legal_entity
      return $store.getters['dashboard/isProfilePurchased'](String(entity.getID(profile)))
    }
  },
  mounted() {
    this.$api('postBrowsingHistory', {
      data: {
        type: 'entity_profile',
        subtype: this.$entity().type,
        object_id: this.profileId
      }
    }).catch(() => {})
    this.$api('getLegalEntities', {
      params: {
        'count[type=le_legal_entities]': 20,
        'le_le_q[accuracy%3Dstart_with]': this.name.slice(0, 5)
      }
    })
      .then((res) => (this.similar.items = res.data))
      .catch(() => {})

    const { legal_entities } = this.profile
    const { name, registry_location_id, registry_location_name, registry_location_uri } = legal_entities

    console.log({
      profileId: this.profileId,
      configs: this.configs,
      profile: { ...this.profile, participants: this.participants, locations: this.locations },
      name: this.name,
      sections: this.sections,
      entityType: this.entityType,
      similar: {
        items: [],
        headers: [
          'Legal name',
          'Company number',
          'Status',
          'Jurisdiction',
          'Registration date'
        ].map((a) => ({ name: a, id: legalEntitiesTableHeaders[a] }))
      },
      breadcrumbs: [
        {
          name: 'Companies',
          title: 'Search companies',
          href: '/companies/search/'
        },
        {
          name: registry_location_name,
          title: `Search companies in ${registry_location_name}`,
          href: `/companies/search/f/jurisdiction-${registry_location_uri}-${registry_location_id}/`
        }
      ]
    })
  }
}
</script>
