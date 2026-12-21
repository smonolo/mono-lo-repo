<script setup lang="ts">
type Language = {
  name: string
  level: string
}

const languages: Language[] = [
  { name: 'Italian', level: 'Native' },
  { name: 'English', level: 'Fluent' },
]
</script>

<template>
  <SectionBand content-class="px-6 py-8 sm:px-10 sm:py-10">
    <section id="languages" class="space-y-4">
      <h2 class="text-[18px] font-semibold tracking-tight text-fg">
        Languages
      </h2>
      <ul
        class="grid grid-cols-1 divide-y divide-border overflow-hidden rounded-[1rem] border border-border bg-surface sm:grid-cols-2 sm:divide-x sm:divide-y-0"
      >
        <li
          v-for="lang in languages"
          :key="lang.name"
          class="flex items-center justify-between gap-4 px-5 py-4"
        >
          <span class="text-[15.5px] font-semibold text-fg">
            {{ lang.name }}
          </span>
          <span class="font-mono text-[13px] text-muted">
            {{ lang.level }}
          </span>
        </li>
      </ul>
    </section>
  </SectionBand>
</template>
