<template>
<section class="hero1">
    <div class="hero-content">
      <h1>Your Premier Aviation Partner</h1>
      <p>
        From aircraft spare parts to charter services and cutting-edge drones,
        SkyNexis delivers comprehensive aviation solutions with unmatched expertise and reliability.
      </p>
      <button class="explore">Explore Our Services</button>
      <button class="get">Get Quote</button>
      <p>
        <i class="fa-solid fa-shield-halved" style="color: #63bae6; font-size:30px; font-family:arial;"></i>
      </p>
    </div>
  </section>

  <section class="services">
    <div class="services-container">
      <div class="services-text">
        <h2>Aircraft Spare Parts</h2>
        <p>
          We supply genuine and certified aircraft spare parts for commercial, private, and military aviation. Our extensive inventory includes engines, avionics, landing gear, hydraulics, and more from leading manufacturers worldwide.
        </p>
        <ul class="bullets">
          <li>Genuine OEM and PMA approved parts</li>
          <li>24/7 global logistics support</li>
          <li>Comprehensive inventory management</li>
          <li>Certified quality assurance</li>
          <li>Competitive pricing and fast delivery</li>
        </ul>
        <button class="view-button">View parts catalog</button>
      </div>
      <img src="/images/5F4DEB85-5D4B-48D6-82E7-118C1988512D.jpeg" alt="Aircraft Spare Parts">
    </div>
  </section>

  <section class="sales">
  <div class="sales-container">

    <img src="/images/756B906D-A302-44C3-815F-728DFC5DB06E.jpeg" alt="Sales Image">


    <div class="sales-text">
      <h2>Charter Aircraft Sales</h2>
      <p>
        Discover our premium selection of charter aircraft for sale. From light jets to heavy jets, turboprops to helicopters, we offer a diverse fleet of well-maintained aircraft from trusted operators worldwide.
      </p>
      <ul class="bullets-sales">
        <li>Pre-owned and new aircraft inventory</li>
        <li>Comprehensive aircraft inspections</li>
        <li>Financing and leasing options</li>
        <li>Professional aircraft brokerage</li>
        <li>Post-sale maintenance support</li>
      </ul>
      <button class="browse-button">Browse Aircraft</button>
    </div>
  </div>
</section>


  <section class="drones">
    <div class="drones-container">
      <div class="drones-text">
        <h2>Drones & UAV Systems</h2>
        <p>
          Explore our comprehensive range of drones and unmanned aerial vehicles for commercial, industrial, and specialized applications. From compact consumer drones to heavy-lift industrial UAVs and military-grade systems.
        </p>
        <ul class="bullets-drones">
          <li>Consumer, commercial & military drones</li>
          <li>Custom UAV configurations</li>
          <li>Training and certification programs</li>
          <li>Maintenance and repair services</li>
          <li>Regulatory compliance support</li>
        </ul>
        <button class="explore-button">Explore Drones</button>
      </div>
      <img src="/images/72B0887C-64CF-4348-89B0-457F441E38FA.jpeg" alt="Aircraft Spare Parts">
    </div>
  </section>
</template>

<script setup>

</script>
<style>
 body {
      margin: 0;
      font-family: Arial, sans-serif;
      background-color: #ffffff;
      color: #333;
    }

    nav {
      display: flex;
      align-items: center;
      justify-content: space-between;
      background-color: #2facff;
      padding: 0 20px;
      width: 100%;
      position: fixed;
      top: 0;
      left: 0;
      height: 90px;
      box-sizing: border-box;
      z-index: 10;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .logo img {
      height: 60px;
      border-radius: 50%;
    }

    .logo a {
      font-size: 28px;
      font-weight: bold;
      color: #ffffff;
      text-decoration: none;
    }

    .nav-links {
      list-style: none;
      display: flex;
      gap: 20px;
      margin: 0;
      padding: 0;
    }

    .nav-links a {
      text-decoration: none;
      color: white;
      font-weight: bold;
      transition: color 0.3s;
    }

    .nav-links a:hover {
      color: #ecedefc2;
    }

    .hero1 {
      position: relative;
      background: url("images/538CA6BA-D6EA-4281-A8EB-50170B3F6628.jpeg") no-repeat center center/cover;
      height: 100vh;
      display: flex;
      align-items: center;
      padding: 0 100px;
      color: white;
      box-sizing: border-box;
      margin-bottom: 70px;
    }

    .hero1::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100vh;
      background: rgba(0, 0, 0, 0.5);
      z-index: 1;
    }

    .hero-content {
      position: relative;
      z-index: 2;
      max-width: 700px;
    }

    .hero-content h1 {
      font-size: 60px;
      margin-bottom: 20px;
      color: #ffffff;
    }

    .hero-content p {
      font-size: 20px;
      margin-bottom: 30px;
      line-height: 1.5;
    }

    .explore {
      background-color: #2facff;
      color: white;
      border: none;
      height: 36px;
      width: 160px;
      border-radius: 2px;
      cursor: pointer;
      margin-right: 40px;
      transition: opacity 0.5s;
    }

    .explore:hover {
      opacity: 0.8;
    }

    .explore:active {
      opacity: 0.4;
    }

    .get {
      background-color: white;
      border-color: rgb(48, 118, 211);
      height: 34px;
      width: 100px;
      border-radius: 2px;
      border-style: solid;
      color: #3076d3;
      cursor: pointer;
      transition: 0.5s;
    }

    .get:hover {
      background-color: rgb(48, 118, 211);
      color: white;
    }

    .get:active {
      opacity: 0.8;
    }

    /*spear parts*/
    .services {
      background: #f7fafa;
      padding: 60px 100px;
    }

    .services-container {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 50px;
    }

    .services-text {
      flex: 1;
      max-width: 600px;
    }

    .services h2 {
      font-size: 36px;
      margin-bottom: 20px;
      margin-top: 20px;
      color: #1F3B73;
    }

    .services p {
      font-size: 18px;
      line-height: 2;
      margin-bottom: 30px;
    }

    .bullets {
      font-size: 18px;
      line-height: 1.9;
      padding-left: 20px;
      margin-bottom:30px;
    }

    .services img {
  float: right;
  width: 550px;
  height: 400px;
  margin-top:50px;
  border-radius: 8px;
    }


  .services::after {
    content: "";
    display: block;
    clear: both;
   }

    .view-button {
      background-color: #2facff;
      color: white;
      border: none;
      height: 50px;
      width: 250px;
      border-radius: 2px;
      cursor: pointer;
      margin-right: 8px;
      transition: opacity 0.5s;

    }

    .view-button:hover {
        opacity: 0.8;
    }
    .view-button:active {
        opacity: 0.4;
    }


    /*sales section*/
    .sales {
  background: #f7fafa;
  padding: 60px 100px;
    }

.sales-container {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 50px;
}

.sales img {
  width: 550px;
  height: 400px;
  border-radius: 8px;
}

.sales-text {
  flex: 1;
  max-width: 600px;
}

.sales h2 {
  font-size: 36px;
  margin-bottom: 20px;
  margin-top: 20px;
  color: #1F3B73;
}

.sales p {
  font-size: 18px;
  line-height: 2;
  margin-bottom: 30px;
}

.bullets-sales {
  font-size: 18px;
  line-height: 1.9;
  padding-left: 20px;
  margin-bottom: 30px;
}

.browse-button {
  background-color: #2facff;
  color: white;
  border: none;
  height: 50px;
  width: 250px;
  border-radius: 2px;
  cursor: pointer;
  transition: opacity 0.5s;
}

.browse-button:hover {
  opacity: 0.8;
}
.browse-button:active {
  opacity: 0.4;
}

    /*drones section*/
    .drones {
      background: #f7fafa;
      padding: 60px 100px;
    }

    .drones-container {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 50px;
    }

    .drones-text {
      flex: 1;
      max-width: 600px;
    }

    .drone h2 {
      font-size: 36px;
      margin-bottom: 20px;
      margin-top: 20px;
      color: #1F3B73;
    }

    .drones p {
      font-size: 18px;
      line-height: 2;
      margin-bottom: 30px;
    }

    .bullets-drones {
      font-size: 18px;
      line-height: 1.9;
      padding-left: 20px;
      margin-bottom:30px;
    }

    .drones img {
  float: right;
  width: 550px;
  height: 400px;
  margin-top:50px;
  border-radius: 8px;
    }


  .drones::after {
    content: "";
    display: block;
    clear: both;
   }

    .explore-button {
      background-color: #2facff;
      color: white;
      border: none;
      height: 50px;
      width: 250px;
      border-radius: 2px;
      cursor: pointer;
      margin-right: 8px;
      transition: opacity 0.5s;

     }

    .explore-button:hover {
        opacity: 0.8;
    }
    .explore-button:active {
        opacity: 0.4;
    }
</style>

