<template lang="pug">
component(:is="type")
</template>

<script>
import Interface from '@/components/dashboard/settings/interface.vue'
import Notifications from '@/components/dashboard/settings/notifications.vue'
import Profile from '@/components/dashboard/settings/profile.vue'
import Security from '@/components/dashboard/settings/security.vue'
import Contacts from '@/components/dashboard/settings/contacts.vue'

export default {
  name: 'DashboardSettings',
  components: {
    Interface,
    Notifications,
    Profile,
    Security,
    Contacts
  },
  async asyncData({ store, route, redirect, localePath }) {
    const { path, name } = route

    if (name.includes('dashboard-settings___')) {
      redirect(localePath('/dashboard/settings/profile/'))
    }
    if (path.includes('contacts')) {
      await store.dispatch('dashboard/getContacts').catch(() => {})
    }
  },
  computed: {
    type() {
      const { path } = this.$route
      let type = 'profile'

      if (path.includes('interface')) {
        type = 'interface'
      } else if (path.includes('contacts')) {
        type = 'contacts'
      } else if (path.includes('notifications')) {
        type = 'notifications'
      } else if (path.includes('security')) {
        type = 'security'
      }
      return type
    },
    breadcrumbs() {
      return [
        {
          name: 'Dashboard',
          href: '/dashboard/'
        },
        {
          name: 'Settings',
          href: '/dashboard/settings/profile/'
        },
        this.$util.capitalize(this.type)
      ]
    }
  }
}
</script>
