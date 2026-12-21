<script setup lang="ts">
import ProjectsCard, {
  type ProjectCardProps,
} from '~/components/projects/ProjectsCard.vue'

const projects: ProjectCardProps[] = [
  {
    title: 'Open Source',
    description:
      'Contributed to several open source projects, developer tools, and AI-assisted workflows, including Italian government institutional websites.',
  },
  {
    title: 'MXC',
    description:
      'Built e-commerce and feedback sites for a popular FiveM resources creator.',
  },
  {
    title: 'Settings Hunt',
    description:
      'Built a game settings sharing platform for uploading and sharing config files and gaming guides.',
  },
  {
    title: 'Breeng',
    description:
      'Led a cross-functional team of 10 creating a multi-platform job seeking application, managing engineering strategy and weekly releases.',
  },
]
</script>

<template>
  <SectionBand content-class="px-6 py-8 sm:px-10 sm:py-10">
    <section id="projects" class="space-y-4">
      <h2 class="text-[18px] font-semibold tracking-tight text-fg">Projects</h2>
      <ul
        class="divide-y divide-border overflow-hidden rounded-[1rem] border border-border bg-surface"
      >
        <ProjectsCard
          v-for="project in projects"
          :key="project.title"
          v-bind="project"
        />
      </ul>
    </section>
  </SectionBand>
</template>
