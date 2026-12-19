<script setup lang="ts">
import Footer from '~/components/layout/Footer.vue'
import Header from '~/components/layout/Header.vue'
</script>

<template>
  <div class="overflow-x-clip">
    <div
      class="mx-auto flex min-h-screen w-full max-w-[700px] flex-col border-border bg-canvas md:border-x"
    >
      <Header />
      <main class="flex-1">
        <slot />
      </main>
      <Footer />
    </div>
  </div>
</template>
