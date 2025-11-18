// aircraftStore.js
import { defineStore } from 'pinia'
import { ref } from 'vue'
import aircraftService from '@/services/aircraftService'

export const useAircraftStore = defineStore('aircraft', () => {
  // state
  const aircrafts = ref([])         // all aircraft data
  const selectedAircraft = ref(null) // single aircraft details
  const loading = ref(false)
  const error = ref(null)

  // ✅ Fetch all aircrafts
  const fetchAllAircrafts = async () => {
    loading.value = true
    error.value = null
    try {
      const res = await aircraftService.getAll()
      aircrafts.value = res.data
      console.log('✈️ Aircrafts loaded:', res.data)
    } catch (err) {
      console.error('❌ Error loading aircrafts:', err)
      error.value = err.response?.data?.message || 'Failed to load aircrafts'
    } finally {
      loading.value = false
    }
  }

  // ✅ Fetch single aircraft by ID
  const fetchAircraftById = async (id) => {
    loading.value = true
    error.value = null
    try {
      const res = await aircraftService.getById(id)
      selectedAircraft.value = res.data
      console.log('📄 Aircraft details:', res.data)
    } catch (err) {
      console.error('❌ Error loading aircraft:', err)
      error.value = err.response?.data?.message || 'Failed to load aircraft details'
    } finally {
      loading.value = false
    }
  }

  // ✅ Add new aircraft (admin use)
  const addAircraft = async (data) => {
    try {
      const res = await aircraftService.add(data)
      aircrafts.value.push(res.data)
      console.log('🆕 Aircraft added:', res.data)
    } catch (err) {
      console.error('❌ Error adding aircraft:', err)
      error.value = err.response?.data?.message || 'Failed to add aircraft'
    }
  }

  // ✅ Update aircraft (admin use)
  const updateAircraft = async (id, data) => {
    try {
      const res = await aircraftService.update(id, data)
      const index = aircrafts.value.findIndex(a => a.id === id)
      if (index !== -1) aircrafts.value[index] = res.data
      console.log('✏️ Aircraft updated:', res.data)
    } catch (err) {
      console.error('❌ Error updating aircraft:', err)
      error.value = err.response?.data?.message || 'Failed to update aircraft'
    }
  }

  // ✅ Delete aircraft (admin use)
  const deleteAircraft = async (id) => {
    try {
      await aircraftService.remove(id)
      aircrafts.value = aircrafts.value.filter(a => a.id !== id)
      console.log(`🗑️ Aircraft ID ${id} deleted`)
    } catch (err) {
      console.error('❌ Error deleting aircraft:', err)
      error.value = err.response?.data?.message || 'Failed to delete aircraft'
    }
  }

  return {
    aircrafts,
    selectedAircraft,
    loading,
    error,
    fetchAllAircrafts,
    fetchAircraftById,
    addAircraft,
    updateAircraft,
    deleteAircraft
  }
})
