<template>
  <n-card title="Random Joke" style="max-width: 400px;">
    <p v-if="loading">Loading joke...</p>
    <p v-else>{{ joke }}</p>
    <n-button type="primary" @click="fetchJoke">Get Another Joke</n-button>
  </n-card>
</template>

<script>
import { NCard, NButton } from 'naive-ui'

export default {
  name: 'RandomJokes',
  components: { NCard, NButton },
  data() {
    return {
      joke: '',
      loading: false
    }
  },
  mounted() {
    this.fetchJoke()
  },
  methods: {
    async fetchJoke() {
      this.loading = true
      try {
        const res = await fetch('https://official-joke-api.appspot.com/random_joke')
        const data = await res.json()
        this.joke = `${data.setup} — ${data.punchline}`
      } catch (err) {
        this.joke = 'Failed to fetch joke.'
      } finally {
        this.loading = false
      }
    }
  }
}
</script>
