<template>
  <n-card title="Daily Advice" style="max-width: 400px;">
    <p v-if="loading">Loading advice...</p>
    <p v-else>{{ advice }}</p>
    <n-button type="success" @click="fetchAdvice">Get New Advice</n-button>
  </n-card>
</template>

<script>
import { NCard, NButton } from 'naive-ui'

export default {
  name: 'AdviceCard',
  components: { NCard, NButton },
  data() {
    return {
      advice: '',
      loading: false
    }
  },
  mounted() {
    this.fetchAdvice()
  },
  methods: {
    async fetchAdvice() {
      this.loading = true
      try {
        const res = await fetch('https://api.adviceslip.com/advice')
        const data = await res.json()
        this.advice = data.slip.advice
      } catch (err) {
        this.advice = 'Failed to fetch advice.'
      } finally {
        this.loading = false
      }
    }
  }
}
</script>
