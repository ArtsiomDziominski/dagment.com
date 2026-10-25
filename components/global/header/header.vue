<template lang="pug">
  header.global-header-component(
    ref="header"
    :class="{ 'menu-open': isMenuOpen }")
    .header-container
      .grid.w-100.cols-3-adaptive
        .flex.a-center.site-logo.item-1
          nuxt-link.flex.a-center.gap-10(:to="localePath('/')")
            img(src="/logo-new.png" alt="site-logo.png")
            //- .fz-42.f-lucida.fw-500 dagment

        .search-form.item-2(:class="{'collapsed': isLogoExpanded }")
          SearchFormHeader


        .flex.gap-10.ml-auto.a-center.item-3(v-if="user")
          nuxt-link(:to="localePath('/info/pricing/')")
            md-filled-button
              md-icon(:style="'width: 20px; height: 20px;'" slot="icon")
                svg(xmlns="http://www.w3.org/2000/svg" height="30px" viewBox="0 -960 960 960" width="30px" fill="currentColor")
                  path(d="M280-160v-66.67h400V-160H280Zm166.67-166.67V-673L331.33-558l-46.66-46.67L480-800l195.33 195.33L628.67-558 513.33-673v346.33h-66.66Z")
              | Upgrade
              
          .flex.gap-10      
            md-icon-button(
              @click="$setPopup('add-support-ticket')"
            )
              md-icon.help-icon
                svg(xmlns="http://www.w3.org/2000/svg" height="16px" viewBox="0 -960 960 960" width="16px" fill="currentColor")
                  path(d="M478-240q21 0 35.5-14.5T528-290q0-21-14.5-35.5T478-340q-21 0-35.5 14.5T428-290q0 21 14.5 35.5T478-240Zm-36-154h74q0-33 7.5-52t42.5-52q26-26 41-49.5t15-56.5q0-56-41-86t-97-30q-57 0-92.5 30T342-618l66 26q5-18 22.5-39t53.5-21q32 0 48 17.5t16 38.5q0 20-12 37.5T506-526q-44 39-54 59t-10 73Zm38 314q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z")
            div      
              //- nuxt-link(:to="localePath('/dashboard/settings/profile/')")
              md-icon-button(id="profile" @click="toggleFilterMenu").profile-icon
                md-icon
                  svg(xmlns="http://www.w3.org/2000/svg" height="16px" viewBox="0 -960 960 960" width="16px" fill="currentColor")
                    path(d="M480-480q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47ZM160-160v-112q0-34 17.5-62.5T224-378q62-31 126-46.5T480-440q66 0 130 15.5T736-378q29 15 46.5 43.5T800-272v112H160Zm80-80h480v-32q0-11-5.5-20T700-306q-54-27-109-40.5T480-360q-56 0-111 13.5T260-306q-9 5-14.5 14t-5.5 20v32Zm240-320q33 0 56.5-23.5T560-640q0-33-23.5-56.5T480-720q-33 0-56.5 23.5T400-640q0 33 23.5 56.5T480-560Zm0-80Zm0 400Z")
              client-only
                vDropdownMenu(
                  :menu="filtersMenu"
                  @action="filtersAction"
                  :anchor='"profile"'
                  :open="isFilterMenuOpen"
                  @close="handleMenuClose"
                  :positioning="'fixed'"
                )
        .flex.gap-10.ml-auto.a-center.item-3(v-else)
          md-icon-button(
            @click="$setPopup('add-support-ticket')"
          )
            md-icon.help-icon
              svg(xmlns="http://www.w3.org/2000/svg" height="16px" viewBox="0 -960 960 960" width="16px" fill="currentColor")
                path(d="M478-240q21 0 35.5-14.5T528-290q0-21-14.5-35.5T478-340q-21 0-35.5 14.5T428-290q0 21 14.5 35.5T478-240Zm-36-154h74q0-33 7.5-52t42.5-52q26-26 41-49.5t15-56.5q0-56-41-86t-97-30q-57 0-92.5 30T342-618l66 26q5-18 22.5-39t53.5-21q32 0 48 17.5t16 38.5q0 20-12 37.5T506-526q-44 39-54 59t-10 73Zm38 314q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z")

          .flex.gap-10
            nuxt-link(:to="localePath('/account/login/')")
              md-outlined-button.color-dark-1 {{ 'Log in' }}
            nuxt-link(:to="localePath('/account/sign-up/')")
              md-filled-button Try for free
</template>

<script>
import { mapState } from 'vuex'
import { disableBodyScroll, enableBodyScroll } from 'body-scroll-lock'

import Logo from '@/components/global/header/logo.vue'
import SearchFormHeader from '@/components/common/search-form-header/search-form-header.vue'

export default {
  name: 'Header',
  components: {
    Logo,
    SearchFormHeader
  },
  computed: {
    ...mapState({
      balance: (state) => state.dashboard.balance
    }),
    user() {
      return this.$store.state.auth.user
    },
    filtersMenu() {
      return [
        [
          {
            label: `<div class="user-credits">Credits <span>${this.balance.credits}</span></div>`,
            action: 'pricing'
          }
        ],
        [
          {
            label: 'Logout',
            action: 'logout'
          }
        ]
      ]
    }
  },
  data() {
    return {
      isMenuOpen: false,
      isLogoExpanded: true,
      isFilterMenuOpen: false
      // filtersMenu: [
      //   [
      //     {
      //       label: `Credits ${this.balance.credits}`,
      //       action: 'pricing'
      //     }
      //   ],
      //   [
      //     {
      //       label: 'Logout',
      //       action: 'logout'
      //     }
      //   ]
      // ]
    }
  },
  watch: {
    isMenuOpen(val) {
      if (val) disableBodyScroll(this.$refs.header)
      else enableBodyScroll(this.$refs.header)
    },
    $route() {
      setTimeout(() => {
        this.isMenuOpen = false
      }, 100)
    }
  },
  beforeDestroy() {
    enableBodyScroll(this.$refs.header)
  },
  methods: {
    expandLogo() {
      this.isLogoExpanded = true
    },
    collapseLogo() {
      this.isLogoExpanded = false
    },
    toggleFilterMenu() {
      this.isFilterMenuOpen = !this.isFilterMenuOpen
    },
    handleMenuClose() {
      this.isFilterMenuOpen = false
    },
    filtersAction(action) {
      const actions = {
        pricing: () => window.open(this.localePath('/info/pricing/'), '_blank'),
        logout: () => this.$store.dispatch('auth/logout')
      }
      actions[action]()
    }
  }
}
</script>

<style scoped>
md-icon-button {
  --md-icon-button-icon-size: 20px;
  @media (max-width: 768px) {
    --md-icon-button-icon-size: 16px;
    max-width: 32px;
    max-height: 32px;
  }
}

md-icon-button.profile-icon {
  --md-icon-button-icon-size: 27px;
  @media (max-width: 768px) {
    --md-icon-button-icon-size: 23px;
    max-width: 32px;
    max-height: 32px;
  }
}

/* md-icon-button .touch {
  @media (max-width: 768px) {
    max-width: 24px;
    max-height: 24px;
  }
} */

md-outlined-button {
  @media (max-width: 768px) {
    padding-inline-start: 16px;
    padding-inline-end: 16px;
    --md-outlined-button-container-height: 32px;
    --md-outlined-button-label-text-size: 12px;
    --md-outlined-button-label-text-color: var(--color-dark-1);
    --md-outlined-button-hover-label-text-color: var(--color-dark-1);
  }
}

md-filled-button {
  @media (max-width: 768px) {
    padding-inline-start: 16px;
    padding-inline-end: 16px;
    --md-filled-button-container-height: 32px;
    --md-filled-button-label-text-size: 12px;
  }
}
</style>
