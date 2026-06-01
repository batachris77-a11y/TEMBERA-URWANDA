<script setup>
import easternHero from '../assets/kigali-Rwanda.jpg'
import akagera from '../assets/akagera.jpg'
import lakeMuhazi from '../assets/lake kivu.jpg'
import rwamagana from '../assets/Rwamagana.jpg'
</script>

<template>
  <!-- HERO SECTION -->
  <section
    class="relative h-[70vh] bg-cover bg-center flex items-center justify-center text-white"
    :style="{ backgroundImage: `url(${easternHero})` }"
  >
    <div class="absolute inset-0 bg-black/50"></div>

    <div class="relative text-center px-4">
      <h1 class="text-5xl md:text-6xl font-bold mb-4">
        Welcome to Eastern Province
      </h1>

      <p class="text-xl text-green-300">
        Home of Wildlife, Lakes, and Natural Beauty
      </p>
    </div>
  </section>

  <!-- ABOUT EASTERN PROVINCE -->
  <section class="py-16 px-8 bg-white">
    <div class="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
      <div>
        <h2 class="text-4xl font-bold text-green-700 mb-6">
          Discover Eastern Province
        </h2>

        <p class="text-gray-700 text-lg mb-4">
          Eastern Province is the largest province in Rwanda and is known for
          its beautiful landscapes, wildlife, agriculture, and lakes.
        </p>

        <p class="text-gray-700 text-lg">
          Visitors enjoy safaris, cultural experiences, lake activities,
          and breathtaking natural scenery.
        </p>
      </div>

      <img
        :src="akagera"
        alt="Eastern Province"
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
          :src="akagera"
          alt="Akagera National Park"
          class="h-56 w-full object-cover"
        />

        <div class="p-6">
          <h3 class="text-2xl font-bold mb-3">
            Akagera National Park
          </h3>

          <p class="text-gray-600">
            Rwanda's premier safari destination featuring lions, elephants,
            giraffes, zebras, and many other wildlife species.
          </p>
        </div>
      </div>

      <!-- CARD 2 -->
      <div class="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300">
        <img
          :src="lakeMuhazi"
          alt="Lake Muhazi"
          class="h-56 w-full object-cover"
        />

        <div class="p-6">
          <h3 class="text-2xl font-bold mb-3">
            Lake Muhazi
          </h3>

          <p class="text-gray-600">
            A beautiful lake ideal for relaxation, boating, fishing,
            and enjoying scenic views.
          </p>
        </div>
      </div>

      <!-- CARD 3 -->
      <div class="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300">
        <img
          :src="rwamagana"
          alt="Rwamagana"
          class="h-56 w-full object-cover"
        />

        <div class="p-6">
          <h3 class="text-2xl font-bold mb-3">
            Rwamagana
          </h3>

          <p class="text-gray-600">
            One of the province's major towns, known for commerce,
            culture, and agricultural activities.
          </p>
        </div>
      </div>

    </div>
  </section>

  <!-- STATISTICS -->
  <section class="py-16 bg-green-700 text-white">
    <div class="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center">

      <div>
        <h2 class="text-5xl font-bold mb-2">3M+</h2>
        <p class="text-xl">Residents</p>
      </div>

      <div>
        <h2 class="text-5xl font-bold mb-2">1</h2>
        <p class="text-xl">National Park</p>
      </div>

      <div>
        <h2 class="text-5xl font-bold mb-2">10+</h2>
        <p class="text-xl">Major Lakes</p>
      </div>

    </div>
  </section>

  <!-- CTA -->
  <section class="py-20 bg-white text-center">
    <h2 class="text-4xl font-bold text-green-700 mb-4">
      Explore Eastern Province Today
    </h2>

    <p class="text-gray-600 mb-6">
      Experience Rwanda's wildlife, lakes, culture, and breathtaking landscapes.
    </p>

    <button
      class="bg-green-700 text-white px-8 py-3 rounded-lg hover:bg-green-800 transition"
    >
      Learn More
    </button>
  </section>
</template>