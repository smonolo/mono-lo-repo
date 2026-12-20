<script setup lang="ts">
import type { NuxtError } from '#app'

type Props = {
  error: NuxtError
}

const props = defineProps<Props>()

useHead({ title: `${props.error.statusCode} | Stefano Monolo` })

const showErrorDetails = ref(false)

const handleClearError = () => {
  clearError({ redirect: '/' })
}
</script>

<template>
  <div>
    <NuxtLayout>
      <SectionBand
        label="error section"
        class="flex-1"
        content-class="space-y-8 px-6 py-12 sm:px-10"
      >
        <div class="space-y-4">
          <a
            :href="`https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/${error.statusCode}`"
            target="_blank"
            rel="noopener noreferrer"
            class="block w-fit font-mono text-5xl font-bold tracking-tight text-fg hover:underline"
          >
            {{ error.statusCode }}
          </a>
          <p class="text-[16px] leading-relaxed text-muted">
            It looks like something went wrong. If the problem is unexpected,
            please reach out to me so I can take a look. Otherwise, you can try
            refreshing the page or going back to the previous page.
          </p>
          <button
            class="text-[14px] font-medium text-fg underline-offset-4 hover:underline"
            @click="showErrorDetails = !showErrorDetails"
          >
            {{ showErrorDetails ? 'Hide' : 'Show' }} error details
          </button>
          <p
            v-if="showErrorDetails"
            class="rounded-[0.75rem] border border-border bg-surface p-4 font-mono text-[13.5px] text-muted"
          >
            {{ error.message }}
          </p>
        </div>
        <button
          class="inline-flex h-10 w-full items-center justify-center rounded-[0.75rem] border border-transparent bg-fg px-4 text-[14px] font-medium text-fg-inverse transition-opacity outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-border-strong"
          @click="handleClearError"
        >
          Got it, take me back home
        </button>
      </SectionBand>
    </NuxtLayout>
  </div>
</template>
