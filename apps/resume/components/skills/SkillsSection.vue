<script setup lang="ts">
export type SkillsSectionProps = {
  title: string
  skills: string[]
}

defineProps<SkillsSectionProps>()
</script>

<template>
  <li class="space-y-2.5 px-5 py-4">
    <h3 class="font-mono text-[12px] font-medium uppercase tracking-wider text-muted">
      {{ title }}
    </h3>
    <ul class="flex flex-wrap gap-1.5">
      <li
        v-for="skill in skills"
        :key="skill"
        class="rounded-[0.5rem] border border-border bg-surface-muted px-2.5 py-1 text-[13.5px] font-medium text-fg"
      >
        {{ skill }}
      </li>
    </ul>
  </li>
</template>
