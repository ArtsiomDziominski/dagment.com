<template lang="pug">
.chart-component
  canvas(ref="chart" :style="{ height: '400px', width: '100%' }")
</template>

<script>
import Chart from 'chart.js/auto'

export default {
  name: 'Chart',
  props: {
    labels: Array,
    datasets: Array,
    options: Object
  },
  data() {
    return {
      chart: null
    }
  },
  mounted() {
    const canvasCtx = this.$refs.chart.getContext('2d')
    if (!this.chart) {
      this.chart = new Chart(canvasCtx, {
        type: 'line',
        data: {
          labels: this.labels,
          datasets: this.datasets
        },
        options: {
          responsive: true,
          scales: {
            x: {
              display: true,
              title: {
                display: true,
                text: 'Date'
              }
            },
            y: {
              display: true,
              beginAtZero: true,
              title: {
                display: true,
                text: 'Amount'
              }
            }
          },
          ...this.options
        }
      })
    }
  }
}
</script>
