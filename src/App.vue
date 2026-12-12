<template>
  <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-slate focus:px-4 focus:py-2 focus:text-white">
    Skip to content
  </a>
  <NavBar />
  <main id="main">
    <Home />
    <AboutMe />
    <Work />
  </main>
  <Footer />
</template>

<script setup>
import NavBar from './components/NavBar.vue'
import Home from './components/Home.vue'
import AboutMe from './components/AboutMe.vue'
import Work from './components/Work.vue'
import Footer from './components/Footer.vue'
</script>
