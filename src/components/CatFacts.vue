<template>
  <n-card title="Cat Fact" style="max-width: 400px;">
    <p v-if="loading">Loading fact...</p>
    <p v-else>{{ fact }}</p>
    <n-button type="info" @click="fetchFact">Get Another Fact</n-button>
  </n-card>
</template>

<script>
import { NCard, NButton } from 'naive-ui'

export default {
  name: 'CatFacts',
  components: { NCard, NButton },
  data() {
    return {
      fact: '',
      loading: false
    }
  },
  mounted() {
    this.fetchFact()
  },
  methods: {
    async fetchFact() {
      this.loading = true
      try {
        const res = await fetch('https://catfact.ninja/fact')
        const data = await res.json()
        this.fact = data.fact
      } catch (err) {
        this.fact = 'Failed to fetch cat fact.'
      } finally {
        this.loading = false
      }
    }
  }
}
</script>
