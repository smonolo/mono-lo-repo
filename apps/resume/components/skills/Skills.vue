<script setup lang="ts">
import SkillsSection, {
  type SkillsSectionProps,
} from '~/components/skills/SkillsSection.vue'

const sections: SkillsSectionProps[] = [
  {
    title: 'Backend',
    skills: ['Node.js', 'Go', 'Python', 'Java', 'Kafka'],
  },
  {
    title: 'AI & LLMs',
    skills: [
      'LLMs',
      'AI Agents',
      'Prompt Engineering',
      'Agentic Workflows',
      'OpenAI API',
    ],
  },
  {
    title: 'Frontend',
    skills: [
      'TypeScript',
      'Vue',
      'Nuxt',
      'React',
      'React Native',
      'Next.js',
      'Vitest',
      'Playwright',
      'HTML',
      'CSS',
    ],
  },
  {
    title: 'Database',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
  },
  {
    title: 'DevOps',
    skills: ['Docker', 'AWS', 'Google Cloud', 'CI/CD', 'Git', 'Linux'],
  },
]
</script>

<template>
  <SectionBand content-class="px-6 py-8 sm:px-10 sm:py-10">
    <section id="skills" class="space-y-4">
      <h2 class="text-[18px] font-semibold tracking-tight text-fg">Skills</h2>
      <ul
        class="divide-y divide-border overflow-hidden rounded-[1rem] border border-border bg-surface"
      >
        <SkillsSection
          v-for="section in sections"
          :key="section.title"
          v-bind="section"
        />
      </ul>
    </section>
  </SectionBand>
</template>
