<script setup>

</script>

<template>
  <v-container fluid class="contact-page pa-0">
    <!-- Hero Section -->
    <div class="hero-section">
      <img src="/images/Menu/rio.jpeg" alt="Contact background" class="hero-image" />
    </div>

    <!-- Floating Contact Card -->
    <v-card class="contact-card mx-auto" >
      <v-card-title class="text-h5 font-weight-bold">Contact Us</v-card-title>

      <v-card-text>
        <v-form>
          <v-row>
            <v-col cols="5" md="6">
              <v-text-field label="First Name*" required></v-text-field>
            </v-col>
            <v-col cols="5" md="6">
              <v-text-field label="Last Name*" required></v-text-field>
            </v-col>
            <v-col cols="5" md="6">
              <v-text-field label="Email*" type="email" required></v-text-field>
            </v-col>
            <v-col cols="5" md="6">
              <v-text-field label="Phone"></v-text-field>
            </v-col>
            <v-col cols="6">
              <v-textarea label="Comment" rows="1"></v-textarea>
            </v-col>
            <v-col cols="5">
              <v-checkbox label="Subscribe and get latest updates by Email"></v-checkbox>
            </v-col>
          </v-row>
          <v-btn color="yellow-darken-2" class="mt-3" block>Submit</v-btn>
        </v-form>
      </v-card-text>
    </v-card>

    <!-- Offices Section -->
    <div class="offices-section pa-6">
      <h2>Offices</h2>
      <p>Address and map go here...</p>
    </div>
    <v-col md="12">
               <v-card color="blue">
                   <div>
                       <h3>An interactive leaflet map</h3>
                       <div id="map" style="height:30vh;"></div>
                   </div>
               </v-card>
           </v-col>
  </v-container>
</template>

<style scoped>
.hero-section {
  position: relative;
  height: 350px;
  overflow: hidden;
}

.hero-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.contact-card {
  position: relative;
  top: -180px;
  max-width: 1100px;
  background: white;
  box-shadow: 0 6px 16px rgba(0,0,0,0.2);
  border-radius: 0px;
  padding: 15px 25px;
  height: 410px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}



.offices-section {
  background: #fff;
  margin-top: -50px;
}
</style>
