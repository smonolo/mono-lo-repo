<script setup lang="ts">
export type EducationCardProps = {
  school: string
  degree: string
  url: string
}

defineProps<EducationCardProps>()
</script>

<template>
  <li class="space-y-1 px-5 py-4">
    <a
      :href="url"
      target="_blank"
      rel="noopener noreferrer"
      class="inline-flex items-center gap-1 text-[15.5px] font-semibold text-fg underline-offset-4 hover:underline focus-visible:underline"
    >
      <span>{{ school }}</span>
      <Icon name="lucide:arrow-up-right" class="size-3.5 text-muted" />
    </a>
    <p class="text-[14.5px] text-muted">
      {{ degree }}
    </p>
  </li>
</template>
