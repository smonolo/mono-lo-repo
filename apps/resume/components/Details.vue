<script setup lang="ts">
type Link = {
  icon: string
  url?: string
  text: string
}

const links: Link[] = [
  {
    icon: 'lucide:mail',
    url: 'mailto:stmonolo@gmail.com',
    text: 'stmonolo@gmail.com',
  },
  {
    icon: 'bi:github',
    url: 'https://github.com/smonolo',
    text: 'smonolo',
  },
  {
    icon: 'bi:linkedin',
    url: 'https://www.linkedin.com/in/stemon/',
    text: 'stemon',
  },
  {
    icon: 'lucide:globe',
    url: 'https://smnl.dev',
    text: 'smnl.dev',
  },
  {
    icon: 'lucide:map-pin',
    text: 'Milan, Italy',
  },
]
</script>

<template>
  <SectionBand
    :border-top="false"
    :overlap-top="false"
    content-class="px-6 py-8 sm:px-10 sm:py-10"
  >
    <section id="details" class="space-y-5">
      <hgroup class="space-y-2">
        <h1
          class="font-heading text-[32px] leading-tight font-bold tracking-[-0.5px] text-fg"
        >
          Stefano Monolo
        </h1>
        <p class="text-[16px] leading-relaxed text-muted">
          I am a software engineer passionate about the web and its
          technologies.
        </p>
      </hgroup>

      <ul class="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[14px]">
        <li v-for="link in links" :key="link.text">
          <a
            v-if="link.url"
            :href="link.url"
            :target="link.url.startsWith('https') ? '_blank' : undefined"
            :rel="link.url.startsWith('https') ? 'noopener noreferrer' : undefined"
            class="inline-flex items-center gap-1.5 font-mono text-[13.5px] text-fg transition-colors hover:text-brand hover:underline focus-visible:underline"
          >
            <Icon :name="link.icon" class="size-3.5 shrink-0 text-muted" />
            <span>{{ link.text }}</span>
          </a>
          <span
            v-else
            class="inline-flex items-center gap-1.5 font-mono text-[13.5px] text-muted"
          >
            <Icon :name="link.icon" class="size-3.5 shrink-0" />
            <span>{{ link.text }}</span>
          </span>
        </li>
      </ul>
    </section>
  </SectionBand>
</template>
