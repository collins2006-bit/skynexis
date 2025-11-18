<template>
  <v-navigation-drawer
    app
    v-model="drawer"
    clipped
    width="250"
    class="grey lighten-5"
  >
    <!-- Logo / Brand -->
    <v-list-item two-line>
      <v-list-item-avatar>
        <v-img src="/logo.png"></v-img>
      </v-list-item-avatar>

      <v-list-item-content>
        <v-list-item-title class="text-h6">AirCharter</v-list-item-title>
        <v-list-item-subtitle>Admin Panel</v-list-item-subtitle>
      </v-list-item-content>
    </v-list-item>

    <v-divider></v-divider>

    <!-- Menu Items -->
    <v-list dense nav>
      <v-list-item
        v-for="item in menuItems"
        :key="item.title"
        :to="item.route"
        link
        :active="currentRoute === item.route"
      >
        <v-list-item-icon>
          <v-icon>{{ item.icon }}</v-icon>
        </v-list-item-icon>
        <v-list-item-title>{{ item.title }}</v-list-item-title>
      </v-list-item>
    </v-list>

    <v-spacer></v-spacer>

    <!-- Logout Button -->
    <v-list dense>
      <v-list-item link @click="logout">
        <v-list-item-icon>
          <v-icon>mdi-logout</v-icon>
        </v-list-item-icon>
        <v-list-item-title>Logout</v-list-item-title>
      </v-list-item>
    </v-list>
  </v-navigation-drawer>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const drawer = ref(true) // toggles the sidebar
const router = useRouter()
const route = useRoute()

const authStore = useAuthStore()

// Compute the current route for active highlighting
const currentRoute = computed(() => route.path)

// Menu Items
const menuItems = [
  { title: 'Dashboard', icon: 'mdi-view-dashboard', route: '/dashboard' },
  { title: 'Aircrafts', icon: 'mdi-airplane', route: '/aircrafts' },
  { title: 'Categories', icon: 'mdi-shape', route: '/categories' },
  { title: 'Users', icon: 'mdi-account-multiple', route: '/users' },
  { title: 'Favorites', icon: 'mdi-heart', route: '/favorites' },
  { title: 'Contact Messages', icon: 'mdi-email', route: '/contacts' },
]

// Logout function
function logout() {
  authStore.logout()
  router.push('/login')
}
</script>

<style scoped>
.v-navigation-drawer {
  border-right: 1px solid #e0e0e0;
}

.v-list-item--active {
  background-color: rgba(0, 150, 136, 0.1) !important;
}
</style>
