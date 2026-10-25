<template lang="pug">
.pricing-component.grow.p-30
  .bg-light-1.rounded-2xl.pt-30
    .rect-buttons.flex.j-center.mb-50
      .btn.unlim(:class="{ active: planType === 'annual' }" @click="planType = 'annual'") Annual
      .btn.unlim(:class="{ active: planType === 'monthly' }" @click="planType = 'monthly'") Monthly

    .pricing-tarifs
      .pricing-grid.mb-8
        .pr-15.pl-30
        .flex.column.px-15(v-for="{ id, name, amount } in plans")
          template(v-if="amount === 0")
            .mb-10 {{ name }}
            .mb-15.fz-24.fw-700 Free
            vButton.mt-auto(
              v-if="user && userBalance.subscription_id === id"
              theme="white"
              size="1"
              disabled
            ) Current
            vButton.mt-auto(
              v-else-if="user && userBalance.subscription_id !== id"
              theme="blue"
              size="1"
              disabled
            ) Upgrade
            vButton.mt-auto(v-else theme="blue" size="1" :to="localePath('/account/login/')") Try for free
            .h-24.mt-10

          template(v-else)
            .mb-10 {{ name }}
            .mb-15.fz-24.fw-700 ${{ $util.formatString(amount) }}
            .mh-16.mb-25.color-gray-2.fz-14 per {{ planType === 'annual' ? 'year' : 'month' }}/user, save 17%
            vButton.mt-auto(
              v-if="user && userBalance.subscription_id === id"
              theme="white"
              size="1"
              disabled
            ) Current
            vButton.mt-auto(
              v-else
              theme="blue"
              size="1"
              @click="$setPopup('payment', { title: name, planType })"
            ) Upgrade
            .flex.j-center.mt-10.color-white.lh-18.py-3.bg-green-1.round-4(v-if="name === 'PRO'") most efficient
            .h-24.mt-10(v-else)

        .flex.column.pr-30.pl-15
          .mb-10 Custom
          .mb-15.fz-24.fw-700 Let’s talk
          vButton.mt-auto(theme="blue" size="1" outline :to="localePath('/info/contact-us/')") Contact
          .h-24.mt-10

      .flex.column.gap-10
        .flex.column(v-for="[entityName, rows] in tables")
          .pricing-grid.fz-13
            .flex.a-center.h-48.pl-30.color-gray-2.tt-uppercase.bd-b {{ entityName }}
            .bd-b(v-for="index in plans.length + 1")
          .pricing-grid.pricing-table-row.fz-14(v-for="row in rows")
            .tooltip {{ tooltips[row[0]] }}
            .pricing-table-cell.flex.a-center.h-55.pl-15.pr-15.bd-t(
              v-for="(item, index) in row"
              :class="{ 'pl-30': index === 0, 'pr-30': index === row.length - 1 }"
            ) {{ item }}
</template>

<script>
import { mapState } from 'vuex'
import Breadcrumbs from '@/components/common/breadcrumbs.vue'

const computePlans = (entityType, plans) => {
  const specificationsConfig = {
    'Records to view': 'limit_record_view',
    'Records to download': 'limit_record_download',
    'Monitoring new records': 'tracking_new',
    'Monitoring changes': 'tracking_existing'
    // 'Bulk search values': 'limit_search_field_values'
  }
  // const indicatorsConfig = {
  //   'Basic profile data': 'profile_data_basic',
  //   'Extended profile data': 'profile_data_extended',
  //   'Profile PDF-reports': 'pdf_reports_profiles',
  //   'Basic lists': 'lists_basic',
  //   'Bulk data export': 'bulk_data_export',
  //   'API: basic search': 'api_search_basic'
  // }
  const result = []

  for (const key in specificationsConfig) {
    const row = [key]
    const type = specificationsConfig[key]

    for (const { specifications } of plans) {
      row.push(specifications.find((a) => a.type === type && a.subtype === entityType)?.value)
    }

    row.push('∞')
    result.push(row)
  }

  return result
}

export default {
  name: 'PricingPage',
  components: {
    Breadcrumbs
  },
  scrollToTop: true,
  async asyncData({ store }) {
    const subsciptions = await store.dispatch('dashboard/Products').catch(() => {})
    const tooltips = {
      'Records to view':
        'Number of legal entities available for viewing on pages with lists of records (search, etc.)',
      'Records to download':
        'Number of legal entities available for downloading on pages with lists of records (search, lists, etc.)',
      'Monitoring new records': 'Number of tasks to monitor newly registered legal entities',
      'Monitoring changes': 'Number of tasks to monitor changes in existing legal entities'
    }
    return {
      tooltips,
      subsciptions,
      planType: 'annual'
    }
  },
  computed: {
    ...mapState({
      user: (state) => state.auth.user,
      userBalance: (state) => state.dashboard.balance
    }),
    plans() {
      const plans = {
        annual: 365,
        monthly: 30
      }
      const planDays = plans[this.planType]
      return this.subsciptions.filter((a) => [0, planDays].includes(a.days))
    },
    tables() {
      return [
        ['legal_entity', 'Legal entities'],
        ['member', 'Members']
      ].map(([entityType, entityName]) => [entityName, computePlans(entityType, this.plans)])
    }
  }
}
</script>
