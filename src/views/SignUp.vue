<template>
  <v-container fluid class="pa-0 ma-0" style="height: 100vh; overflow: hidden;">
    <v-row no-gutters class="h-100">
      <!-- Left Side: Register Form -->
      <v-col
        cols="12"
        md="5"
        class="d-flex flex-column justify-center px-12 py-8 bg-white"
      >
        <div class="max-w-400 mx-auto">
          <div class="mb-8">
            <h1 class="text-h4 font-weight-bold mb-1">Create Your Account </h1>
            <p class="text-body-1 text-grey-darken-1">
              Fill in your details to get started
            </p>
          </div>

          <v-form @submit.prevent="signup" class="mt-4">
            <v-text-field
              v-model="state.name"
              label="Name"
              prepend-inner-icon="mdi-account"
              variant="underlined"
              density="comfortable"
              required
            />

            <v-text-field
              v-model="state.email"
              label="Email"
              type="email"
              prepend-inner-icon="mdi-email-outline"
              variant="underlined"
              density="comfortable"
              required
            />

            <v-text-field
              v-model="state.password"
              label="Password"
              type="password"
              prepend-inner-icon="mdi-lock-outline"
              variant="underlined"
              density="comfortable"
              required
            />

            <v-text-field
              v-model="state.password_confirmation"
              label="Confirm Password"
              type="password"
              prepend-inner-icon="mdi-lock-outline"
              variant="underlined"
              density="comfortable"
              required
            />

            <v-row class="mt-6" align="center">
              <v-btn
                type="button"
                variant="outlined"
                @click="clear"
                :disabled="loading"
              >
                Clear
              </v-btn>

              <v-spacer></v-spacer>

              <v-btn color="primary" type="submit" :loading="loading">
                Sign Up
              </v-btn>
            </v-row>
          </v-form>

          <div class="mt-10 text-center">
            <span class="text-grey-darken-1">
              Already a member?
              <RouterLink to="/login">Login</RouterLink>
            </span>
          </div>
        </div>
      </v-col>

      <!-- Right Side: Aircraft Image -->
      <v-col
        md="7"
        class="d-none d-md-flex"
        style="
          background-image: url('https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&w=1600&q=80');
          background-size: cover;
          background-position: center;
        "
      >
        <!-- Optional dark overlay and text -->
        <div
          class="d-flex flex-column justify-center align-center w-100 h-100"
          style="background: rgba(0, 0, 0, 0.35); color: white;"
        >
          <h2 class="text-h4 font-weight-medium mb-2">Fly into the future</h2>
          <p class="text-subtitle-1">
            Simple registration for an elevated experience
          </p>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import api from '../services/api'
import TokenService from '../services/TokenService'
import { RouterLink } from 'vue-router'

const initialState = {
  name: '',
  email: '',
  password: '',
  password_confirmation: '',
}

const state = ref({ ...initialState })
const loading = ref(false)

async function signup() {
  loading.value = true
  try {
    const response = await api.post('/register', state.value)
    TokenService.setToken(response.data)
    alert('Registration Successful!')
  } catch (error) {
    console.error('Registration Failed', error.response?.data || error.message)
  } finally {
    loading.value = false
    clear()
  }
}

function clear() {
  state.value = { ...initialState }
}
</script>

<style scoped>
.max-w-400 {
  max-width: 400px;
}
</style>
