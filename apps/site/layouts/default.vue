<script setup lang="ts">
import Footer from '~/components/layout/Footer.vue'
import Header from '~/components/layout/Header.vue'
</script>

<template>
  <div class="flex min-h-screen w-full flex-col overflow-x-clip bg-canvas">
    <Header />
    <main class="flex flex-1 flex-col">
      <slot />
    </main>
    <Footer />
  </div>
</template>
