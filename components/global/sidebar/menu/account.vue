<template lang="pug">
.sidebar-col
  .sidebar-title Menu
  nuxt-link.sidebar-menu-item(:to="localePath('/account/login/')" exact-active-class="active") Sign in
  nuxt-link.sidebar-menu-item(:to="localePath('/account/sign-up/')" exact-active-class="active") Register
</template>
