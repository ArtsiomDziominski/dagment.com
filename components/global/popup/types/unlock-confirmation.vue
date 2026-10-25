<template lang="pug">
.flex.column
  .mb-23.lh-22
    | You are about to unlock this company profile.
    strong 1 
    | credits will be deducted from your balance.
  .flex.j-between
    .flex.shrink-0.gap-20
      md-filled-button(@click="$emit('close')") Confirm
    .ml-30.mr-10
      md-text-button(@click="$emit('close')") Cancel
</template>
