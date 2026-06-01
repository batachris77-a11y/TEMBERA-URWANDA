<script setup>
import kigaliHero from '../assets/kigali.png'
import cityView from '../assets/city.jpg'
import conventionCenter from '../assets/KCC.jpg'
import nyarutarama from '../assets/nyarutara.jpg'
</script>

<template>
  <!-- HERO SECTION -->
  <section
    class="relative h-[70vh] bg-cover bg-center flex items-center justify-center text-white"
    :style="{ backgroundImage: `url(${kigaliHero})` }"
  >
    <div class="absolute inset-0 bg-black/50"></div>

    <div class="relative text-center px-4">
      <h1 class="text-5xl md:text-6xl font-bold mb-4">
        Welcome to Kigali
      </h1>

      <p class="text-xl text-green-300">
        Africa's Cleanest and Most Beautiful City
      </p>
    </div>
  </section>

  <!-- ABOUT KIGALI -->
  <section class="py-16 px-8 bg-white">
    <div class="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
      <div>
        <h2 class="text-4xl font-bold text-green-700 mb-6">
          Discover Kigali
        </h2>

        <p class="text-gray-700 text-lg mb-4">
          Kigali is the capital city of Rwanda and one of Africa's fastest-growing cities.
          It is known for its cleanliness, safety, modern infrastructure, and beautiful hills.
        </p>

        <p class="text-gray-700 text-lg">
          Visitors enjoy cultural attractions, shopping centers, restaurants,
          historical sites, and breathtaking city views.
        </p>
      </div>

      <img
        :src="cityView"
        alt="Kigali City"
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
          :src="conventionCenter"
          alt="Convention Centre"
          class="h-56 w-full object-cover"
        />

        <div class="p-6">
          <h3 class="text-2xl font-bold mb-3">
            Convention Centre
          </h3>

          <p class="text-gray-600">
            One of Kigali's most iconic landmarks, especially beautiful at night.
          </p>
        </div>
      </div>

      <!-- CARD 2 -->
      <div class="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300">
        <img
          :src="cityView"
          alt="City View"
          class="h-56 w-full object-cover"
        />

        <div class="p-6">
          <h3 class="text-2xl font-bold mb-3">
            City Views
          </h3>

          <p class="text-gray-600">
            Enjoy panoramic views of Kigali's rolling hills and modern skyline.
          </p>
        </div>
      </div>

      <!-- CARD 3 -->
      <div class="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300">
        <img
          :src="nyarutarama"
          alt="Nyarutarama"
          class="h-56 w-full object-cover"
        />

        <div class="p-6">
          <h3 class="text-2xl font-bold mb-3">
            Nyarutarama
          </h3>

          <p class="text-gray-600">
            A modern neighborhood featuring parks, restaurants, and recreation.
          </p>
        </div>
      </div>

    </div>
  </section>

  <!-- STATISTICS -->
  <section class="py-16 bg-green-700 text-white">
    <div class="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center">

      <div>
        <h2 class="text-5xl font-bold mb-2">1M+</h2>
        <p class="text-xl">Residents</p>
      </div>

      <div>
        <h2 class="text-5xl font-bold mb-2">100+</h2>
        <p class="text-xl">Hotels & Restaurants</p>
      </div>

      <div>
        <h2 class="text-5xl font-bold mb-2">24/7</h2>
        <p class="text-xl">Vibrant City Life</p>
      </div>

    </div>
  </section>

  <!-- CTA -->
  <section class="py-20 bg-white text-center">
    <h2 class="text-4xl font-bold text-green-700 mb-4">
      Explore Kigali Today
    </h2>

    <p class="text-gray-600 mb-6">
      Experience the heart of Rwanda through culture, history, and modern living.
    </p>

    <button
      class="bg-green-700 text-white px-8 py-3 rounded-lg hover:bg-green-800 transition"
    >
      Learn More
    </button>
  </section>
</template>