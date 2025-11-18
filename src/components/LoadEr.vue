<template>
  <div class="d-flex flex-column align-center justify-center my-10">

    <v-progress-circular
      indeterminate
      color="teal"
      size="60"
      width="6"
    ></v-progress-circular>


    <div class="mt-3 text-caption text-grey-darken-1">
      {{ message }}
    </div>
  </div>
</template>

<script setup>
// const props = defineProps({
//   message: {
//     type: String,
//     default: 'Loading, please wait...'
//   }
//})
</script>

<style scoped>
.d-flex {
  min-height: 200px;
}
</style>
