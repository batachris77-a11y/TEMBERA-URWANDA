<template>
<footer class="bg-green-800 text-white px-8 py-10 mt-10">
    <div class="flex flex-wrap justify-between gap-8">
        <!--this is about of footer-->
        <div>
          <h3 class="text-yellow-300 font-bold text-lg mb-3">TEMBERA U RWANDA</h3>
          <p class="text-sm text-green-200 ">Discover.the.beautyof the land of a Thousand hills </p>
        </div>
        <!--quick linka-->
        <div>
        <h3 class="text-yellow-300 font-bold text-lg mb-3">QUICK LINKS</h3>
        <ul class="space-y-2 text-sm">
            <li><RouterLink to="/" class=" hover:text-yellow-300">Home</RouterLink></li>
            <li><RouterLink to="/About" class=" hover:text-yellow-300">About</RouterLink></li>
            <li><RouterLink to="/service" class=" hover:text-yellow-300">service</RouterLink></li>
            <li><RouterLink to="/contact" class=" hover:text-yellow-300">contact</RouterLink></li>
            
        </ul>
        </div>
        <!--Destinations-->
         <div>
        <h3 class="text-yellow-300 font-bold text-lg mb-3">Destination</h3>
        <ul class="space-y-2 text-sm">
           <li><RouterLink to="/North" class=" hover:text-yellow-300">NorthernProvince</RouterLink></li>
<li><RouterLink to="/East" class=" hover:text-yellow-300">EasternProvince</RouterLink></li>
<li><RouterLink to="/west" class=" hover:text-yellow-300">WestenProvince</RouterLink></li>
<li><RouterLink to="/south" class=" hover:text-yellow-300">southernProvince</RouterLink></li>
   <li><RouterLink to="/kigali" class=" hover:text-yellow-300">KigaliProvince</RouterLink></li>
   
     </ul>
         </div>

         <!--contact info-->
         <div>
            <h3 class="text-yellow-200">contacts</h3>
         <ul class="space-y-2 text-green-300 text-sm">
            <li>ahantunyaburanga@gmail.com</li>
            <li>0796048805</li>
            <li>Kagugu kigali Rwanda</li>
         </ul> 
         </div>
         </div>

         <!--compright info-->
         <div> 
            <h3 class="border-t border-green-600 mt-8 pt-4 text-sm text-green-300">Copyright</h3>
            <p class="text-center">$copy; 😍2026 Tembera u Rwanda.ALL rights reserved</p>
         </div>
        </footer>
        </template
