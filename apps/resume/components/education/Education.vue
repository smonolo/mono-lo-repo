<script setup lang="ts">
import EducationCard, {
  type EducationCardProps,
} from '~/components/education/EducationCard.vue'

const education: EducationCardProps[] = [
  {
    school: 'Università del Piemonte Orientale',
    degree: 'Bachelor of Technology - Computer Science',
    url: 'https://www.uniupo.it',
  },
  {
    school: 'Liceo Scientifico Claudio Cavalleri',
    degree: 'High School Diploma - Applied Sciences',
    url: 'https://www.liceocavalleri.edu.it',
  },
]
</script>

<template>
  <SectionBand content-class="px-6 py-8 sm:px-10 sm:py-10">
    <section id="education" class="space-y-4">
      <h2 class="text-[18px] font-semibold tracking-tight text-fg">
        Education
      </h2>
      <ul
        class="divide-y divide-border overflow-hidden rounded-[1rem] border border-border bg-surface"
      >
        <EducationCard
          v-for="edu in education"
          :key="edu.school"
          v-bind="edu"
        />
      </ul>
    </section>
  </SectionBand>
</template>
