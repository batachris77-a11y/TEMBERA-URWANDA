<script setup>
import southernHero from '../assets/Museums of Rwanda.jpg'
import nyanza from '../assets/Nyanze.jpg'
import huye from '../assets/lake.jpg'
import nyungwe from '../assets/Nyungwe.jpg'
</script>

<template>
  <!-- HERO SECTION -->
  <section
    class="relative h-[70vh] bg-cover bg-center flex items-center justify-center text-white"
    :style="{ backgroundImage: `url(${southernHero})` }"
  >
    <div class="absolute inset-0 bg-black/50"></div>

    <div class="relative text-center px-4">
      <h1 class="text-5xl md:text-6xl font-bold mb-4">
        Welcome to Southern Province
      </h1>

      <p class="text-xl text-green-300">
        Rwanda's Cultural and Historical Heartland
      </p>
    </div>
  </section>

  <!-- ABOUT SOUTHERN PROVINCE -->
  <section class="py-16 px-8 bg-white">
    <div class="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
      <div>
        <h2 class="text-4xl font-bold text-green-700 mb-6">
          Discover Southern Province
        </h2>

        <p class="text-gray-700 text-lg mb-4">
          Southern Province is one of Rwanda's most vibrant regions, known for
          its rich culture, historical heritage, and beautiful landscapes.
        </p>

        <p class="text-gray-700 text-lg">
          Visitors enjoy royal heritage sites, museums, educational centers,
          forests, and breathtaking natural scenery.
        </p>
      </div>

      <img
        :src="nyanza"
        alt="Southern Province"
        class="rounded-2xl shadow-xl w-full"
      />
    </div>
  </section>

  <!-- TOP ATTRACTIONS -->
  <section class="py-16 bg-gray-100 px-8">
    <h2 class="text-4xl font-bold text-center text-green-700 mb-12">
      Top Attractions
    </h2>

    <div class="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

      <!-- CARD 1 -->
      <div class="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300">
        <img
          :src="nyanza"
          alt="Nyanza Royal Palace"
          class="h-56 w-full object-cover"
        />

        <div class="p-6">
          <h3 class="text-2xl font-bold mb-3">
            Nyanza Royal Palace
          </h3>

          <p class="text-gray-600">
            Explore Rwanda's royal history and traditional culture.
          </p>
        </div>
      </div>

      <!-- CARD 2 -->
      <div class="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300">
        <img
          :src="huye"
          alt="Huye City"
          class="h-56 w-full object-cover"
        />

        <div class="p-6">
          <h3 class="text-2xl font-bold mb-3">
            Huye City
          </h3>

          <p class="text-gray-600">
            Home to museums, universities, and cultural institutions.
          </p>
        </div>
      </div>

      <!-- CARD 3 -->
      <div class="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300">
        <img
          :src="nyungwe"
          alt="Nyungwe Forest"
          class="h-56 w-full object-cover"
        />

        <div class="p-6">
          <h3 class="text-2xl font-bold mb-3">
            Nyungwe Forest
          </h3>

          <p class="text-gray-600">
            Discover wildlife, hiking trails, and the famous canopy walk.
          </p>
        </div>
      </div>

    </div>
  </section>

  <!-- STATISTICS -->
  <section class="py-16 bg-green-700 text-white">
    <div class="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center">

      <div>
        <h2 class="text-5xl font-bold mb-2">2.6M+</h2>
        <p class="text-xl">Residents</p>
      </div>

      <div>
        <h2 class="text-5xl font-bold mb-2">8</h2>
        <p class="text-xl">Districts</p>
      </div>

      <div>
        <h2 class="text-5xl font-bold mb-2">50+</h2>
        <p class="text-xl">Tourist Attractions</p>
      </div>

    </div>
  </section>

  <!-- CTA -->
  <section class="py-20 bg-white text-center">
    <h2 class="text-4xl font-bold text-green-700 mb-4">
      Explore Southern Province Today
    </h2>

    <p class="text-gray-600 mb-6">
      Experience Rwanda's rich heritage, culture, and natural beauty.
    </p>

    <button
      class="bg-green-700 text-white px-8 py-3 rounded-lg hover:bg-green-800 transition"
    >
      Learn More
    </button>
  </section>
</template>