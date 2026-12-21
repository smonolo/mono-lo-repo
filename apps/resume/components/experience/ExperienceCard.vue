<script setup lang="ts">
export type ExperienceCardProps = {
  position: string
  company: string
  period: string
  location: string
  achievements: string[]
  skills: string[]
  url: string
}

defineProps<ExperienceCardProps>()
</script>

<template>
  <li class="space-y-3 px-5 py-5">
    <div class="space-y-1">
      <h3 class="text-[16px] font-semibold leading-snug text-fg">
        {{ position }} at
        <a
          :href="url"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-0.5 underline-offset-4 hover:underline focus-visible:underline"
        >
          <span>{{ company }}</span>
          <Icon name="lucide:arrow-up-right" class="size-3.5 text-muted" />
        </a>
      </h3>
      <p class="font-mono text-[13px] text-muted">
        {{ period }} · {{ location }}
      </p>
    </div>

    <ul v-if="achievements.length" class="space-y-1.5">
      <li
        v-for="(achievement, key) in achievements"
        :key="key"
        class="flex items-start gap-2.5 text-[14.5px] leading-relaxed text-muted"
      >
        <span
          class="mt-2.25 size-1 shrink-0 rounded-full bg-border-strong"
          aria-hidden="true"
        />
        <span>{{ achievement }}</span>
      </li>
    </ul>

    <ul v-if="skills.length" class="flex flex-wrap gap-1.5 pt-1">
      <li
        v-for="skill in skills"
        :key="skill"
        class="rounded-[0.5rem] border border-border bg-surface-muted px-2 py-0.5 font-mono text-[12px] text-muted"
      >
        {{ skill }}
      </li>
    </ul>
  </li>
</template>
