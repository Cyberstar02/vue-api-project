<template>
  <div id="app" style="padding: 20px;">
    <n-space vertical>
      <CatFacts />
      <RandomJokes />
      <AdviceCard />
    </n-space>
  </div>
</template>

<script>
/* eslint-disable */
import { NSpace } from 'naive-ui'
import CatFacts from './components/CatFacts.vue'
import RandomJokes from './components/RandomJokes.vue'
import AdviceCard from './components/AdviceCard.vue'

export default {
  components: {
    NSpace,
    CatFacts,
    RandomJokes,
    AdviceCard
  }
}
</script>
