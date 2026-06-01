<script setup>
import { RouterLink } from 'vue-router'
import { ref, computed } from 'vue'

const defaultLang = localStorage.getItem('siteLanguage') || 'eng'
const language = ref(defaultLang)

const translations = {
  eng: {
    home: 'Home',
    about: 'About Us',
    service: 'Services',
    gallery: 'Gallery',
    destinations: 'Destinations',
    contact: 'Contact Us',
    photos: 'Photos',
    videos: 'Videos',
    northern: 'Northern Province',
    southern: 'Southern Province',
    eastern: 'Eastern Province',
    western: 'Western Province',
    kigali: 'Kigali City'
  },
  fr: {
    home: 'Accueil',
    about: 'À Propos',
    service: 'Services',
    gallery: 'Galerie',
    destinations: 'Destinations',
    contact: 'Contactez-nous',
    photos: 'Photos',
    videos: 'Vidéos',
    northern: 'Province Nord',
    southern: 'Province Sud',
    eastern: 'Province Est',
    western: 'Province Ouest',
    kigali: 'Ville de Kigali'
  },
  kiny: {
    home: 'Ahabanza',
    about: 'Ibyerekeye',
    service: 'Serivisi',
    gallery: 'Ishusho',
    destinations: 'Ahantu',
    contact: 'Twandikire',
    photos: 'Amafoto',
    videos: 'Amashusho',
    northern: 'Akarere ka Ruguru',
    southern: 'Akarere ka Amajyepfo',
    eastern: 'Akarere ka Iburasirazuba',
    western: 'Akarere ka Iburengerazuba',
    kigali: 'Umujyi wa Kigali'
  }
}

const nav = computed(() => translations[language.value] || translations.eng)

function setLanguage(lang) {
  language.value = lang
  localStorage.setItem('siteLanguage', lang)
}
</script>

<template>
 <nav class="bg-green-800 text-white px-8 py-4 flex items-center justify-between shadow-lg">
   <img src="../assets/tourism.png" alt="logo" class="w-14 h-14 object-cover rounded-full">

   <div class="flex items-center gap-6 w-full justify-end">
     <ul class="flex gap-8 text-sm font-medium">
       <li><RouterLink to="/" class="hover:text-yellow-300">{{ nav.home }}</RouterLink></li>
       <li><RouterLink to="/about" class="hover:text-yellow-300">{{ nav.about }}</RouterLink></li>
       <li><RouterLink to="/service" class="hover:text-yellow-300">{{ nav.service }}</RouterLink></li>
       <li class="relative group">
         <RouterLink to="/destinations" class="hover:text-yellow-300">{{ nav.gallery }} <span>✔</span></RouterLink>
   <ul class="invisible group-hover:visible opacity-0 group-hover:opacity-100 absolute bg-white text-green-900 rounded shadow w-48 top-full left-0 z-50 mt-2">
      <li><RouterLink to="/kigali" class="block px-4 py-2 hover:bg-green-200 text-green-900">{{ nav.photos }}</RouterLink></li>
      <li><RouterLink to="/service" class="block px-4 py-2 hover:bg-green-200 text-green-900">{{ nav.videos }}</RouterLink></li>
   </ul>
   </li>
  <li class="relative group">
      <RouterLink to="/destinations" class="hover:text-yellow-300">{{ nav.destinations }} <span>✔</span></RouterLink>
      <ul class="invisible group-hover:visible opacity-0 group-hover:opacity-100 absolute bg-white text-green-900 rounded shadow w-48 top-full left-0 z-50 mt-2">
      <li><RouterLink to="/north" class="block px-4 py-2 hover:bg-green-200 text-green-900">{{ nav.northern }}</RouterLink></li>
      <li><RouterLink to="/south" class="block px-4 py-2 hover:bg-green-200 text-green-900">{{ nav.southern }}</RouterLink></li>
      <li><RouterLink to="/east" class="block px-4 py-2 hover:bg-green-200 text-green-900">{{ nav.eastern }}</RouterLink></li>
      <li><RouterLink to="/west" class="block px-4 py-2 hover:bg-green-200 text-green-900">{{ nav.western }}</RouterLink></li>
      <li><RouterLink to="/kigali" class="block px-4 py-2 hover:bg-green-200 text-green-900">{{ nav.kigali }}</RouterLink></li>
   </ul>
   </li>

   <li><RouterLink to="/contact" class="hover:text-yellow-300">{{ nav.contact }}</RouterLink></li>
</ul>

     <div class="relative group">
       <button class="bg-white text-green-800 px-3 py-2 rounded-lg font-semibold hover:bg-green-100 transition">
         {{ language }}
       </button>
       <div class="invisible group-hover:visible opacity-0 group-hover:opacity-100 absolute right-0 mt-2 w-24 rounded-lg bg-white text-green-800 shadow-lg z-50">
         <button @click="setLanguage('eng')" class="w-full text-left px-3 py-2 hover:bg-green-100">eng</button>
         <button @click="setLanguage('kiny')" class="w-full text-left px-3 py-2 hover:bg-green-100">kiny</button>
         <button @click="setLanguage('fr')" class="w-full text-left px-3 py-2 hover:bg-green-100">fr</button>
       </div>
     </div>
   </div>
 </nav>
</template>