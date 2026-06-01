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
    name: 'Home',
    component: Home
  },
  {
    path: '/about',
    name: 'About',
    component: About
  },
  {
    path: '/service',
    name: 'Service',
    component: Service
  },
  {
    path: '/destinations',
    name: 'Destinations',
    component: Destinations
  },
  {
    path: '/kigali',
    name: 'Kigali',
    component: Kigali
  },
  {
    path: '/east',
    name: 'East',
    component: East
  },
  {
    path: '/west',
    name: 'West',
    component: West
  },
  {
    path: '/north',
    name: 'North',
    component: North
  },
  {
    path: '/south',
    name: 'South',
    component: South
  },
  {
    path: '/contact',
    name: 'Contact',
    component: Contact
  }
]

 
const router = createRouter({
  history: createWebHistory(),
  routes,
});


export default router


