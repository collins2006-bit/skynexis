<template>
  <v-container>
    <v-row>
      <v-col
        v-for="plane in aircraftStore.aircrafts"
        :key="plane.id"
        cols="12" sm="6" md="4"
      >
        <AircraftCard
          :aircraft="plane"
          @view="openAircraftDetails"
        />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { onMounted } from 'vue'
import { useAircraftStore } from '../stores/aircraft'
import AircraftCard from '../components/AircraftCard.vue'

const aircraftStore = useAircraftStore()

onMounted(() => {
  aircraftStore.getAircrafts()
})

function openAircraftDetails(id) {
  // example: navigate to the aircraft detail view
  console.log('View aircraft with ID:', id)
}
</script>
