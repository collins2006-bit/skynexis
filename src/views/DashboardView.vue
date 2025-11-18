<script setup>
import { ref, onMounted } from 'vue'

const loading = ref(true)
const stats = ref({
  users: 0,
  sales: 0,
  messages: 0,
})

onMounted(() => {
  // fake loading — replace with real API call later
  setTimeout(() => {
    stats.value = {
      users: 124,
      sales: 87,
      messages: 13,
    } 
    loading.value = false
  }, 700)
})
</script>

<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-6">Dashboard</h1>

    <div v-if="loading">Loading…</div>

    <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div class="p-4 bg-white rounded shadow">
        <h2 class="text-gray-600 text-sm">Users</h2>
        <p class="text-xl font-semibold">{{ stats.users }}</p>
      </div>

      <div class="p-4 bg-white rounded shadow">
        <h2 class="text-gray-600 text-sm">Sales</h2>
        <p class="text-xl font-semibold">{{ stats.sales }}</p>
      </div>

      <div class="p-4 bg-white rounded shadow">
        <h2 class="text-gray-600 text-sm">Messages</h2>
        <p class="text-xl font-semibold">{{ stats.messages }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* keep it light */
</style>
