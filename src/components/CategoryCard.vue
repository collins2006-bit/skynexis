<template>
  <v-card
    class="ma-2"
    elevation="3"
    rounded="xl"
    max-width="250"
    hover
    @click="$emit('select', category.id)"
  >
    <!-- Optional category image -->
    <v-img
      v-if="category.image"
      :src="category.image"
      height="150"
      cover
      class="rounded-t-xl"
    ></v-img>

    <v-card-title class="text-h6 mt-2">
      {{ category.name }}
    </v-card-title>

    <v-card-text class="text-body-2 text-grey-darken-2">
      {{ category.description?.length > 80
        ? category.description.substring(0, 80) + '...'
        : category.description || 'No description available' }}
    </v-card-text>

    <v-divider></v-divider>

    <v-card-actions>
      <v-btn text color="primary" @click.stop="$emit('select', category.id)">
        View Aircrafts
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup>
// const props = defineProps({
//   category: {
//     type: Object,
//     required: true,
//   },
// })

// const emit = defineEmits(['select'])
</script>

<style scoped>
.v-card {
  cursor: pointer;
  transition: transform 0.2s ease-in-out;
}
.v-card:hover {
  transform: scale(1.03);
}
</style>
