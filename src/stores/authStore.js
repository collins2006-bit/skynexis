// authStore.js
import { defineStore } from 'pinia'
import { ref } from 'vue'
import authService from '@/services/AuthService'
import tokenService from '@/services/token' // handles localStorage

export const useAuthStore = defineStore('auth', () => {
 
  const user = ref(null)
  const token = ref(tokenService.getToken()) // load from localStorage
  const loading = ref(false)
  const error = ref(null)
  const isAuthenticated = ref(!!token.value)


  const login = async (credentials) => {
    loading.value = true
    error.value = null
    try {
      const res = await authService.login(credentials)
      user.value = res.data.user
      token.value = res.data.token

      tokenService.saveToken(res.data.token)
      isAuthenticated.value = true
      console.log(' Logged in:', user.value)
    } catch (err) {
      console.error(' Login failed:', err)
      error.value = err.response?.data?.message || 'Invalid credentials'
    } finally {
      loading.value = false
    }
  }

  const register = async (data) => {
    loading.value = true
    error.value = null
    try {
      const res = await authService.register(data)
      user.value = res.data.user
      token.value = res.data.token
      tokenService.saveToken(res.data.token)
      isAuthenticated.value = true
      console.log('User registered:', user.value)
    } catch (err) {
      console.error('Registration failed:', err)
      error.value = err.response?.data?.message || 'Registration failed'
    } finally {
      loading.value = false
    }
  }

  const logout = async () => {
    try {
      await authService.logout()
    } catch (err) {
      console.warn('Logout error (probably token expired):', err)
    } finally {
      user.value = null
      token.value = null
      isAuthenticated.value = false
      tokenService.removeToken()
      console.log('Logged out')
    }
  }
  const fetchUser = async () => {
    if (!token.value) return
    try {
      const res = await authService.getUser()
      user.value = res.data
    } catch (err) {
      console.error(' Failed to fetch user:', err)
      logout()
    }
  }

  return {
    user,
    token,
    loading,
    error,
    isAuthenticated,
    login,
    register,
    logout,
    fetchUser
  }
})
