import { createRouter, createWebHistory } from 'vue-router'


import Home from '../views/Home.vue'
import About from '../views/About.vue';
import Service from '../views/service.vue';
import Destinations from '../views/Destinations.vue';
import Contact from '../views/contact.vue';
import Kigali from '../views/kigali.vue';
import East from '../views/East.vue';
import West from '../views/west.vue';
import North from '../views/North.vue';
import South from '../views/south.vue';

const routes = [
  {
    path: '/',
    component: Home
  },
  {
    path: '/About',
    component: About
  },
  {
    path: '/service',
    component: Service
  },
  {
    path: '/Destinations',
    component: Destinations
  },
  {
    path: '/kigali',
    component:Kigali
  },
  
   {
    path: '/East',
    component:East
  },
  
 {
    path: '/west',
    component:West
  },
  
 {
    path: '/North',
    component:North
  },
   {
    path: '/south',
    component:South
  },
]
 
const router = createRouter({
  history: createWebHistory(),
  routes,
});


export default router


