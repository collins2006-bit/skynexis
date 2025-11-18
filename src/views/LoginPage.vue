<template>
  <v-container fluid class="pa-0 ma-0" style="height: 100vh; overflow: hidden;">
    <v-row no-gutters class="h-100">

       <v-col
        cols="12"
        md="5"
        class="d-flex flex-column justify-center px-12 py-8 bg-white"
      >
        <div class="mx-auto" style="width: 65%;">

          <div class="mb-10">
            <h1 class="text-h4 font-weight-bold mb-1">Welcome </h1>
            <p class="text-body-1 text-grey-darken-1">
              Sign in to access your account
            </p>
          </div>


          <v-form @submit.prevent="login" class="mt-6">
            <v-text-field
              v-model="state.email"
              label="Email"
              prepend-inner-icon="mdi-email-outline"
              type="email"
              variant="underlined"
              required
              density="comfortable"
            />

            <v-text-field
              v-model="state.password"
              :type="showPassword ? 'text' : 'password'"
              label="Password"
              prepend-inner-icon="mdi-lock-outline"
              append-inner-icon="mdi-eye"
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
                Sign In
              </v-btn>
            </v-row>
          </v-form>

          <div class="mt-10 text-center">
            <span class="text-grey-darken-1">
              Don't have an account?
              <v-btn text @click="register">Not yet register? Register</v-btn>
            </span>
          </div>
        </div>
      </v-col>


      <v-col
        md="7"
        class="d-none d-md-flex"
        style="
          background-image: url('https://unsplash.com/photos/rf6ywHVkrlY/download?');
          background-size: cover;
          background-position: center;
        "
      >
        <div
          class="d-flex flex-column justify-center align-center w-100 h-100"
          style="background: rgba(0, 0, 0, 0.4); color: white;"
        >
          <h2 class="text-h4 font-weight-medium mb-2">Welcome to Our Portal</h2>
          <p class="text-subtitle-1">
            Secure, simple, and beautiful login experience
          </p>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import api from '../services/api'
import router from '@/router'

const authStore = useAuthStore()

const username = ref('')
const password = ref('')

async function login() {
  try {
    console.log('Trying to authenticate', username.value)
    const response = await api.post('login', {
      email: username.value,
      password: password.value,
    })

    authStore.login(response?.data)
   
    username.value = ''
    password.value = ''
    router.push('/welcome')
  } catch (error) {
    console.error('Login failed', error)
  }
}

onMounted(()=>{
  if (!sessionStorage.getItem('reloaded')) {
    sessionStorage.setItem('reloaded', 'true')
    window.location.reload()
  } else {
    sessionStorage.removeItem('reloaded')
  }
})

function register() {
  router.push('/signup')
}
</script>
