<script setup lang="ts">
type BannerSlot = 'left' | 'center' | 'right'

defineProps<{
  color: string
  bgClass: string
  label: string
}>()

const activeSlot = ref<BannerSlot>('center')

const moveTo = (slot: BannerSlot) => {
  activeSlot.value = slot
}

let mq: MediaQueryList | undefined
const onViewportChange = (e: MediaQueryListEvent | MediaQueryList) => {
  if (e.matches && activeSlot.value !== 'center') {
    activeSlot.value = 'center'
  }
}

onMounted(() => {
  mq = window.matchMedia('(max-width: 767px)')
  onViewportChange(mq)
  mq.addEventListener('change', onViewportChange)
})

onBeforeUnmount(() => {
  mq?.removeEventListener('change', onViewportChange)
})
</script>

<template>
  <div
    class="banner-band relative h-48 w-full"
    :style="{ '--banner-color': color }"
  >
    <!-- Left outer slot -->
    <div class="banner-slot-frame banner-slot-side right-full">
      <button
        type="button"
        :aria-label="`Move ${label} banner to left`"
        class="banner-slot banner-slot-empty"
        @click="moveTo('left')"
      />
      <Transition name="banner-fade">
        <div
          v-if="activeSlot === 'left'"
          aria-hidden="true"
          class="banner-slot banner-slot-active group"
          :class="bgClass"
        >
          <slot />
        </div>
      </Transition>
    </div>

    <!-- Center main-column slot -->
    <div class="banner-slot-frame relative h-full w-full">
      <button
        type="button"
        :aria-label="`Move ${label} banner to center`"
        class="banner-slot banner-slot-empty"
        @click="moveTo('center')"
      />
      <Transition name="banner-fade">
        <div
          v-if="activeSlot === 'center'"
          aria-hidden="true"
          class="banner-slot banner-slot-active group"
          :class="bgClass"
        >
          <slot />
        </div>
      </Transition>
    </div>

    <!-- Right outer slot -->
    <div class="banner-slot-frame banner-slot-side left-full">
      <button
        type="button"
        :aria-label="`Move ${label} banner to right`"
        class="banner-slot banner-slot-empty"
        @click="moveTo('right')"
      />
      <Transition name="banner-fade">
        <div
          v-if="activeSlot === 'right'"
          aria-hidden="true"
          class="banner-slot banner-slot-active group"
          :class="bgClass"
        >
          <slot />
        </div>
      </Transition>
    </div>
  </div>
</template>

<style scoped>
.banner-slot-frame {
  height: 100%;
}

.banner-slot-side {
  position: absolute;
  top: 0;
  width: calc(max(0px, (100vw - 700px) / 2));
}

.banner-slot {
  position: absolute;
  inset: 0;
  display: flex;
  height: 100%;
  width: 100%;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-top-width: 1px;
  border-bottom-width: 1px;
  border-color: var(--border);
}

.banner-slot-active {
  border-style: solid;
}

.banner-slot-empty {
  border-style: dashed;
  background-color: color-mix(in srgb, var(--banner-color) 5%, transparent);
  cursor: pointer;
  transition: background-color 150ms ease;
}

.banner-slot-empty:hover {
  background-color: color-mix(in srgb, var(--banner-color) 10%, transparent);
}

.banner-slot-empty:focus-visible {
  outline: 2px solid var(--border-strong);
  outline-offset: -2px;
}

.banner-fade-enter-active,
.banner-fade-leave-active {
  transition: opacity 160ms ease;
}

.banner-fade-enter-from,
.banner-fade-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .banner-fade-enter-active,
  .banner-fade-leave-active {
    transition-duration: 0ms;
  }
}

@media (max-width: 767px) {
  .banner-slot-side {
    display: none;
  }
}
</style>
