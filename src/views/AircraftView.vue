<script setup>
import { ref, onMounted } from 'vue'

const loading = ref(true)
const aircraft = ref([])

onMounted(() => {
  // fake data — replace with real API later
  setTimeout(() => {
    aircraft.value = [
      { id: 1, model: 'A320', owner: 'SkyNexis', status: 'Active' },
      { id: 2, model: 'B737', owner: 'KenAir', status: 'Maintenance' },
      { id: 3, model: 'Cessna 208', owner: 'Regional Wings', status: 'Active' },
    ]
    loading.value = false
  }, 700)
})

const getStatusColor = (status) => {
  if (status === 'Active') return 'text-green-600'
  if (status === 'Maintenance') return 'text-yellow-600'
  return 'text-gray-500'
}
</script>

<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-6">Aircraft</h1>

    <div v-if="loading">Loading aircraft…</div>

    <div v-else class="bg-white rounded shadow overflow-hidden">
      <table class="w-full text-left">
        <thead class="bg-gray-100">
          <tr>
            <th class="p-3">ID</th>
            <th class="p-3">Model</th>
            <th class="p-3">Owner</th>
            <th class="p-3">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="plane in aircraft"
            :key="plane.id"
            class="border-b hover:bg-gray-50"
          >
            <td class="p-3">{{ plane.id }}</td>
            <td class="p-3">{{ plane.model }}</td>
            <td class="p-3">{{ plane.owner }}</td>
            <td class="p-3">
              <span :class="getStatusColor(plane.status)">
                {{ plane.status }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
/* keep it simple */
</style>
