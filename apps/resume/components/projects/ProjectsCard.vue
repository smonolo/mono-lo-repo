<script setup lang="ts">
export type ProjectCardProps = {
  title: string
  description: string
}

defineProps<ProjectCardProps>()
</script>

<template>
  <li class="space-y-1.5 px-5 py-4">
    <h3 class="text-[15.5px] font-semibold text-fg">{{ title }}</h3>
    <p class="text-[14.5px] leading-relaxed text-muted">
      {{ description }}
    </p>
  </li>
</template>
