<script setup lang="ts">
const route = useRoute()

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
]

const isActive = (to: string) =>
  to === '/' ? route.path === '/' : route.path.startsWith(to)
</script>

<template>
  <header class="w-full shrink-0">
    <SectionBand
      label="navigation bar"
      :border-top="false"
      :border-bottom="true"
      :overlap-top="false"
      content-class="flex h-14 items-center justify-between gap-4 px-6 sm:px-10"
    >
      <NuxtLink
        to="/"
        aria-label="Home"
        class="flex items-center transition-opacity hover:opacity-75"
      >
        <span
          class="bg-brand size-7 shrink-0 rounded-[0.25rem]"
          aria-hidden="true"
        />
      </NuxtLink>

      <nav aria-label="Main navigation" class="flex items-center gap-1">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="rounded-[0.625rem] px-3 py-1.5 text-[14px] font-medium transition-colors"
          :class="
            isActive(item.to)
              ? 'bg-surface-muted text-fg'
              : 'text-muted hover:bg-surface-hover hover:text-fg'
          "
        >
          {{ item.label }}
        </NuxtLink>
      </nav>
    </SectionBand>
  </header>
</template>
