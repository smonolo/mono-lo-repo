<script setup lang="ts">
withDefaults(
  defineProps<{
    bgClass?: string
    contentClass?: string
    borderTop?: boolean
    borderBottom?: boolean
    overlapTop?: boolean
  }>(),
  {
    bgClass: '',
    contentClass: '',
    borderTop: true,
    borderBottom: true,
    overlapTop: true,
  }
)
</script>

<template>
  <div
    class="section-band w-full"
    :class="overlapTop ? '-mt-px' : ''"
  >
    <div
      class="hidden border-dashed border-border/50 md:block print:hidden"
      :class="[borderTop ? 'border-t' : '', borderBottom ? 'border-b' : '']"
      aria-hidden="true"
    />

    <div
      class="w-full min-w-0 border-border md:border-x print:border-x-0"
      :class="[
        borderTop ? 'border-t' : '',
        borderBottom ? 'border-b' : '',
        bgClass,
        contentClass,
      ]"
    >
      <slot />
    </div>

    <div
      class="hidden border-dashed border-border/50 md:block print:hidden"
      :class="[borderTop ? 'border-t' : '', borderBottom ? 'border-b' : '']"
      aria-hidden="true"
    />
  </div>
</template>

<style scoped>
.section-band {
  display: grid;
  grid-template-columns: minmax(0, 1fr) min(100%, 960px) minmax(0, 1fr);
}

@media (max-width: 767px) {
  .section-band {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media print {
  .section-band {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
