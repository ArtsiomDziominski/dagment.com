<template lang="pug">
  .toggle-button
    button(@click="handleClick(0)" :class="{'active': activeSide === 0}" :style="`width: ${width[0]}px;`" v-tooltip="tooltips[0]")
      md-icon(v-if="activeSide === 0" slot="icon")
        svg(xmlns="http://www.w3.org/2000/svg" height="11px" viewBox="0 -960 960 960" width="14px" fill="currentColor")
          path(d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z")
      | {{ labels[0] }}
    button(@click="handleClick(1)" :class="{'active': activeSide === 1}" :style="`width: ${width[1]}px;`" v-tooltip="tooltips[1]")
      md-icon(v-if="activeSide === 1" slot="icon")
        svg(xmlns="http://www.w3.org/2000/svg" height="11px" viewBox="0 -960 960 960" width="14px" fill="currentColor")
          path(d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z")
      | {{ labels[1] }}
</template>

<script>
export default {
  props: {
    labels: {
      type: Array,
      default: () => ['Default', 'Prospecting']
    },
    width: {
      type: Array,
      default: () => ['97', '128']
    },
    tooltips: {
      type: Array,
      default: () => ['Default view', 'Prospecting view']
    },
    onClickFirst: {
      type: Function,
      required: true
    },
    onClickSecond: {
      type: Function,
      required: true
    }
  },
  data() {
    return {
      activeSide: 0
    }
  },
  methods: {
    handleClick(index) {
      this.activeSide = index
      if (index === 0) {
        this.onClickFirst()
      } else {
        this.onClickSecond()
      }
    }
  }
}
</script>

<style>
.toggle-button {
  display: flex;
  gap: 1px;
  width: fit-content;
  height: 40px;
  overflow: hidden;
  background: var(--color-gray-4);
  border: 1px solid var(--color-gray-4);
  border-radius: 20px;
}

.toggle-button button {
  display: flex;
  gap: 4px;
  align-items: center;
  justify-content: center;
  color: var(--color-gray-5);
  font-size: 14px;
  background: #ffffff;
}

.toggle-button button.active {
  background: var(--color-blue-6);
}
</style>
