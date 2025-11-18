
import { defineStore } from 'pinia'
import favoriteService from '@/services/favoriteService'
import { ref } from 'vue'

export const useFavoriteStore = defineStore('favorite', () => {
  // state
  const favorites = ref([])        // all user favorites
  const loading = ref(false)       // for UI loading state
  const error = ref(null)          // to catch backend errors or network issues


  const fetchFavorites = async () => {
    loading.value = true
    error.value = null
    try {
      const res = await favoriteService.getAll()
      favorites.value = res.data
    } catch (err) {
      console.error('Error fetching favorites:', err)
      error.value = err.response?.data?.message || 'Failed to load favorites'
    } finally {
      loading.value = false
    }
  }


  const addFavorite = async (aircraftId) => {
    try {
      const res = await favoriteService.add(aircraftId)

      favorites.value.push(res.data)
    } catch (err) {
      console.error('Error adding favorite:', err)
      error.value = err.response?.data?.message || 'Could not add favorite'
    }
  }


  const removeFavorite = async (favoriteId) => {
    try {
      await favoriteService.remove(favoriteId)
      favorites.value = favorites.value.filter(f => f.id !== favoriteId)
    } catch (err) {
      console.error('Error removing favorite:', err)
      error.value = err.response?.data?.message || 'Could not remove favorite'
    }
  }


  const isFavorited = (aircraftId) => {
    return favorites.value.some(fav => fav.aircraft_id === aircraftId)
  }

  return {
    favorites,
    loading,
    error,
    fetchFavorites,
    addFavorite,
    removeFavorite,
    isFavorited
  }
})
