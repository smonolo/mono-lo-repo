<script setup lang="ts">
defineProps<{
  color: string
  bgClass: string
  label: string
}>()
</script>

<template>
  <SectionBand
    :label="`${label} banner`"
    :color="color"
    :tint-opacity="5"
    :tint-hover-opacity="10"
    :switch-min-width="1024"
    :bg-class="bgClass"
    content-class="group flex h-48 items-center justify-center"
  >
    <slot />
  </SectionBand>
</template>
