<script setup lang="ts">
const socials = [
  {
    name: 'GitHub',
    icon: 'bi:github',
    url: 'https://github.com/smonolo?ref=smnl.dev',
  },
  {
    name: 'LinkedIn',
    icon: 'bi:linkedin',
    url: 'https://www.linkedin.com/in/stemon/?ref=smnl.dev',
  },
]
</script>

<template>
  <footer class="w-full shrink-0">
    <SectionBand
      label="footer"
      :border-top="true"
      :border-bottom="false"
      content-class="flex items-center justify-between gap-4 px-6 py-6 sm:px-10"
    >
      <div class="flex items-center gap-x-3">
        <a
          v-for="social in socials"
          :key="social.name"
          :href="social.url"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="social.name"
          class="leading-0 text-muted transition-colors hover:text-fg"
        >
          <Icon :name="social.icon" class="size-4" />
        </a>
      </div>
      <p class="text-[14px] text-muted transition-colors hover:text-fg">
        <a
          href="https://git.new/monorepo?ref=smnl.dev"
          target="_blank"
          rel="noopener noreferrer"
          class="hover:underline"
        >
          GitHub
        </a>
      </p>
    </SectionBand>
  </footer>
</template>
