<script setup lang="ts">
import { activeProjects } from '~/data/projects'

useHead({
  title: 'Projects | Stefano Monolo',
})
</script>

<template>
  <div class="flex flex-1 flex-col">
    <SectionBand
      label="projects heading"
      content-class="px-6 py-8 sm:px-10 sm:py-10"
    >
      <hgroup class="space-y-2">
        <h1 class="font-heading text-[32px] leading-tight font-bold tracking-[-0.5px] text-fg">
          Projects
        </h1>
        <p class="text-[16px] leading-relaxed text-muted">
          Personal tools, experiments, and open-source work I'm building outside
          my day job.
        </p>
      </hgroup>
    </SectionBand>

    <SectionBand
      label="projects list"
      class="flex-1"
      content-class="px-6 py-8 sm:px-10 sm:py-10"
    >
      <ul
        class="divide-y divide-border overflow-hidden rounded-[1rem] border border-border bg-surface"
      >
        <li
          v-for="project in activeProjects"
          :key="project.name"
          class="space-y-2.5 px-5 py-5 transition-colors hover:bg-surface-hover"
        >
          <h2 class="text-[16px] font-semibold text-fg">
            {{ project.name }}
          </h2>
          <p class="text-[15px] leading-relaxed text-muted">
            {{ project.details }}
          </p>
          <div class="flex flex-wrap gap-x-5 gap-y-1.5 pt-0.5 text-[13.5px]">
            <a
              :href="`https://${project.domain}/?ref=smnl.dev`"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 font-mono text-fg hover:underline focus-visible:underline"
            >
              {{ project.domain }}
              <Icon name="lucide:arrow-up-right" class="size-3.5 text-muted" />
            </a>
            <a
              v-if="project.githubUrl"
              :href="project.githubUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 text-muted hover:text-fg hover:underline focus-visible:underline"
            >
              GitHub
              <Icon name="lucide:arrow-up-right" class="size-3.5" />
            </a>
          </div>
        </li>
      </ul>
    </SectionBand>
  </div>
</template>
