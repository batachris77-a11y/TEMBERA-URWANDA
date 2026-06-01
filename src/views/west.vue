<script setup>
import westernHero from '../assets/lake kivu.jpg'
import kivuLake from '../assets/lake.jpg'
import nyungwe from '../assets/Nyungwe.jpg'
import rubavu from '../assets/Rubavu (2).jpg'
</script>

<template>
  <!-- HERO SECTION -->
  <section
    class="relative h-[70vh] bg-cover bg-center flex items-center justify-center text-white"
    :style="{ backgroundImage: `url(${westernHero})` }"
  >
    <div class="absolute inset-0 bg-black/50"></div>

    <div class="relative text-center px-4">
      <h1 class="text-5xl md:text-6xl font-bold mb-4">
        Welcome to Western Province
      </h1>

      <p class="text-xl text-green-300">
        Home of Lake Kivu, Mountains, and Natural Wonders
      </p>
    </div>
  </section>

  <!-- ABOUT WESTERN PROVINCE -->
  <section class="py-16 px-8 bg-white">
    <div class="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
      <div>
        <h2 class="text-4xl font-bold text-green-700 mb-6">
          Discover Western Province
        </h2>

        <p class="text-gray-700 text-lg mb-4">
          Western Province is one of Rwanda's most scenic regions, known for
          its beautiful landscapes, mountains, forests, and the stunning shores
          of Lake Kivu.
        </p>

        <p class="text-gray-700 text-lg">
          Visitors enjoy nature, adventure tourism, cultural experiences,
          hiking, boating, and breathtaking views.
        </p>
      </div>

      <img
        :src="kivuLake"
        alt="Lake Kivu"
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
          :src="nyungwe"
          alt="Nyungwe Forest"
          class="h-56 w-full object-cover"
        />

        <div class="p-6">
          <h3 class="text-2xl font-bold mb-3">
            Nyungwe Forest
          </h3>

          <p class="text-gray-600">
            One of Africa's oldest rainforests, famous for canopy walks,
            primates, and biodiversity.
          </p>
        </div>
      </div>

      <!-- CARD 2 -->
      <div class="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300">
        <img
          :src="kivuLake"
          alt="Lake Kivu"
          class="h-56 w-full object-cover"
        />

        <div class="p-6">
          <h3 class="text-2xl font-bold mb-3">
            Lake Kivu
          </h3>

          <p class="text-gray-600">
            One of Africa's Great Lakes, perfect for boating, swimming,
            relaxation, and sunset views.
          </p>
        </div>
      </div>

      <!-- CARD 3 -->
      <div class="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300">
        <img
          :src="rubavu"
          alt="Rubavu"
          class="h-56 w-full object-cover"
        />

        <div class="p-6">
          <h3 class="text-2xl font-bold mb-3">
            Rubavu
          </h3>

          <p class="text-gray-600">
            A vibrant lakeside city known for beaches, resorts,
            and tourism activities.
          </p>
        </div>
      </div>

    </div>
  </section>

  <!-- STATISTICS -->
  <section class="py-16 bg-green-700 text-white">
    <div class="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center">

      <div>
        <h2 class="text-5xl font-bold mb-2">2.5M+</h2>
        <p class="text-xl">Residents</p>
      </div>

      <div>
        <h2 class="text-5xl font-bold mb-2">1</h2>
        <p class="text-xl">National Park</p>
      </div>

      <div>
        <h2 class="text-5xl font-bold mb-2">90km+</h2>
        <p class="text-xl">Lake Kivu Shoreline</p>
      </div>

    </div>
  </section>

  <!-- CTA -->
  <section class="py-20 bg-white text-center">
    <h2 class="text-4xl font-bold text-green-700 mb-4">
      Explore Western Province Today
    </h2>

    <p class="text-gray-600 mb-6">
      Experience Rwanda's lakes, forests, mountains, and unforgettable adventures.
    </p>

    <button
      class="bg-green-700 text-white px-8 py-3 rounded-lg hover:bg-green-800 transition"
    >
      Learn More
    </button>
  </section>
</template>