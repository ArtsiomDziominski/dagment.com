<template lang="pug">
.home-join-component.flex.column.a-center
  h2 Join successful companies using Dagment
  .text.mb-40 Get started with our FREE account
  vButton.button(
    v-if="!$store.state.auth.user"
    theme="green"
    :to="localePath('/account/sign-up/')"
  ) Start using for FREE
  .image-container
    img.d-block(src="/images/home/join.jpg" alt="Company search")
</template>
