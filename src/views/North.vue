<script setup>
import provinceHero from '../assets/volcanoes.jpg'
import cityView from '../assets/kigali-Rwanda.jpg'
import volcanoesImg from '../assets/volcanoes.jpg'
import lakeView from '../assets/lake.jpg'
</script>

<template>
  <!-- HERO SECTION -->
  <section
    class="relative h-[70vh] bg-cover bg-center flex items-center justify-center text-white"
    :style="{ backgroundImage: `url(${provinceHero})` }"
  >
    <div class="absolute inset-0 bg-black/50"></div>

    <div class="relative text-center px-4">
      <h1 class="text-5xl md:text-6xl font-bold mb-4">
        Welcome to Northern Province
      </h1>

      <p class="text-xl text-green-300">
        Rwanda’s Home of Volcanoes and Natural Beauty
      </p>
    </div>
  </section>

  <!-- ABOUT SECTION -->
  <section class="py-16 px-8 bg-white">
    <div class="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
      <div>
        <h2 class="text-4xl font-bold text-green-700 mb-6">
          Discover Northern Province
        </h2>

        <p class="text-gray-700 text-lg mb-4">
          Northern Province is one of Rwanda’s most scenic regions, known for its volcanoes,
          lush green hills, and rich biodiversity.
        </p>

        <p class="text-gray-700 text-lg">
          It is a key tourism destination featuring national parks, lakes, hiking trails,
          and cultural experiences.
        </p>
      </div>

      <img
        :src="cityView"
        alt="Northern Province landscape"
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
        <img :src="volcanoesImg" class="h-56 w-full object-cover" />
        <div class="p-6">
          <h3 class="text-2xl font-bold mb-3">Volcanoes National Park</h3>
          <p class="text-gray-600">
            Famous for mountain gorillas and breathtaking volcanic scenery.
          </p>
        </div>
      </div>

      <!-- CARD 2 -->
      <div class="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300">
        <img :src="cityView" class="h-56 w-full object-cover" />
        <div class="p-6">
          <h3 class="text-2xl font-bold mb-3">Rolling Hills</h3>
          <p class="text-gray-600">
            Scenic landscapes perfect for photography and relaxation.
          </p>
        </div>
      </div>

      <!-- CARD 3 -->
      <div class="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300">
        <img :src="lakeView" class="h-56 w-full object-cover" />
        <div class="p-6">
          <h3 class="text-2xl font-bold mb-3">Lakes & Nature</h3>
          <p class="text-gray-600">
            Beautiful lakes surrounded by green hills and peaceful nature.
          </p>
        </div>
      </div>

    </div>
  </section>

  <!-- STATISTICS -->
  <section class="py-16 bg-green-700 text-white">
    <div class="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center">

      <div>
        <h2 class="text-5xl font-bold mb-2">300K+</h2>
        <p class="text-xl">Residents</p>
      </div>

      <div>
        <h2 class="text-5xl font-bold mb-2">5+</h2>
        <p class="text-xl">Tourist Destinations</p>
      </div>

      <div>
        <h2 class="text-5xl font-bold mb-2">24/7</h2>
        <p class="text-xl">Natural Beauty</p>
      </div>

    </div>
  </section>

  <!-- CTA -->
  <section class="py-20 bg-white text-center">
    <h2 class="text-4xl font-bold text-green-700 mb-4">
      Explore Northern Province
    </h2>

    <p class="text-gray-600 mb-6">
      Discover volcanoes, wildlife, and unforgettable landscapes.
    </p>

    <button class="bg-green-700 text-white px-8 py-3 rounded-lg hover:bg-green-800 active:scale-95 transition">
      Learn More
    </button>
  </section>
</template>