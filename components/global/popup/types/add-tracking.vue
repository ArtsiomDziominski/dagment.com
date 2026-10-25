<template lang="pug">
.flex.column
  .mb-23.lh-22
    | Start monitoring changes to
    strong 11
    | selected companies.
  .flex.j-between
    .flex.shrink-0.gap-20
      md-filled-button(@click="$emit('close')") Save
    .ml-30.mr-10
      md-text-button(@click="$emit('close')") Cancel
</template>
