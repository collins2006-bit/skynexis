<template>
  <v-card class="ma-2" elevation="2" rounded="lg">
    <v-card-title class="d-flex align-center">
      <!-- Avatar -->
      <v-avatar size="40" class="me-3">
        <v-img :src="review.user?.avatar || defaultAvatar"></v-img>
      </v-avatar>

      <div>
        <div class="text-subtitle-1 font-weight-medium">{{ review.user?.name || 'Anonymous' }}</div>
        <div class="text-caption text-grey-darken-1">
          {{ formattedDate }}
        </div>
      </div>

      <!-- Rating Stars -->
      <v-spacer></v-spacer>
      <div class="d-flex align-center">
        <v-icon
          v-for="i in 5"
          :key="i"
          :color="i <= review.rating ? 'amber' : 'grey lighten-1'"
          small
        >
          mdi-star
        </v-icon>
      </div>
    </v-card-title>

    <v-card-text class="text-body-2 text-grey-darken-2">
      {{ review.comment }}
    </v-card-text>
  </v-card>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  review: {
    type: Object,
    required: true,
  },
})

const defaultAvatar = 'https://randomuser.me/api/portraits/lego/1.jpg'

const formattedDate = computed(() => {
  if (!props.review.created_at) return ''
  const d = new Date(props.review.created_at)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
})
</script>

<style scoped>
.v-card {
  transition: transform 0.15s ease-in-out;
}
.v-card:hover {
  transform: translateY(-3px);
}
</style>
