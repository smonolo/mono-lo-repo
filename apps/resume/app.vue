<script setup lang="ts">
import Details from '~/components/Details.vue'
import Experience from '~/components/experience/Experience.vue'
import Projects from '~/components/projects/Projects.vue'
import Skills from '~/components/skills/Skills.vue'
import Education from '~/components/education/Education.vue'
import Volunteering from '~/components/volunteering/Volunteering.vue'
import Languages from '~/components/languages/Languages.vue'

useHead({ title: 'Stefano Monolo - Resume' })
</script>

<template>
  <main class="flex min-h-screen w-full flex-col overflow-x-clip bg-canvas">
    <Details />
    <Experience />
    <Projects />
    <Skills />
    <Education />
    <Volunteering />
    <Languages />
  </main>
</template>
