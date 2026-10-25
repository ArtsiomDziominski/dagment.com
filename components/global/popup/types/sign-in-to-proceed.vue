<template lang="pug">
.flex.column
  .mb-23.lh-22 Please log in to complete your request.
  .flex.j-between
    .flex.shrink-0.gap-20
      nuxt-link(:to="localePath('/account/login/')")
        md-filled-button(@click="$emit('close')") {{'Log in'}}
      nuxt-link(:to="localePath('/account/sign-up/')")
        md-text-button(@click="$emit('close')") {{ 'Sign Up' }}
    .ml-30.mr-10
      md-text-button(@click="$emit('close')") Cancel
</template>
