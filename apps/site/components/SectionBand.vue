<script setup lang="ts">
type BandSlot = 'left' | 'center' | 'right'

const slots: BandSlot[] = ['left', 'center', 'right']
const slotColumn: Record<BandSlot, number> = {
  left: 1,
  center: 2,
  right: 3,
}

const props = withDefaults(
  defineProps<{
    label: string
    color?: string
    bgClass?: string
    contentClass?: string
    borderTop?: boolean
    borderBottom?: boolean
    tintOpacity?: number
    tintHoverOpacity?: number
    overlapTop?: boolean
    switchMinWidth?: number
  }>(),
  {
    color: 'var(--fg)',
    bgClass: '',
    contentClass: '',
    borderTop: true,
    borderBottom: true,
    tintOpacity: 2.5,
    tintHoverOpacity: 6,
    overlapTop: true,
    switchMinWidth: 1280,
  }
)

const activeSlot = ref<BandSlot>('center')
const contentEl = ref<HTMLElement | null>(null)
const canSwitch = useMinWidth(props.switchMinWidth)

const fadeInContent = () => {
  if (!import.meta.client || !contentEl.value) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  contentEl.value.animate([{ opacity: 0 }, { opacity: 1 }], {
    duration: 160,
    easing: 'ease',
  })
}

const moveTo = (slot: BandSlot) => {
  if (!canSwitch.value || activeSlot.value === slot) return
  activeSlot.value = slot
  fadeInContent()
}

watch(canSwitch, (allowed) => {
  if (!allowed && activeSlot.value !== 'center') {
    activeSlot.value = 'center'
  }
})
</script>

<template>
  <div
    class="section-band w-full"
    :class="[
      overlapTop ? '-mt-px' : '',
      borderTop ? 'band-border-t' : '',
      borderBottom ? 'band-border-b' : '',
    ]"
    :style="{
      '--band-color': color,
      '--band-tint': `${tintOpacity}%`,
      '--band-tint-hover': `${tintHoverOpacity}%`,
    }"
  >
    <div
      v-for="slotName in slots"
      :key="slotName"
      class="section-slot-frame"
      :class="[
        `section-slot-${slotName}`,
        activeSlot === slotName ? 'is-active' : 'is-empty',
      ]"
    >
      <button
        v-if="canSwitch && activeSlot !== slotName"
        type="button"
        :aria-label="`Move ${label} to ${slotName}`"
        class="section-slot-btn"
        @click="moveTo(slotName)"
      />
    </div>

    <div
      ref="contentEl"
      class="section-slot-content relative min-h-full w-full min-w-0 overflow-hidden"
      :class="[bgClass, contentClass]"
      :style="{ gridColumn: slotColumn[activeSlot] }"
    >
      <slot />
    </div>
  </div>
</template>

<style scoped>
.section-band {
  display: grid;
  grid-template-columns: minmax(0, 1fr) min(100%, 700px) minmax(0, 1fr);
}

.section-slot-frame {
  grid-row: 1;
  position: relative;
  min-width: 0;
  min-height: 100%;
  border-color: var(--border);
}

.section-slot-left {
  grid-column: 1;
}

.section-slot-center {
  grid-column: 2;
  border-left-style: solid;
  border-right-style: solid;
  border-left-width: 1px;
  border-right-width: 1px;
}

.section-slot-right {
  grid-column: 3;
}

.band-border-t > .section-slot-frame {
  border-top-width: 1px;
}

.band-border-b > .section-slot-frame {
  border-bottom-width: 1px;
}

.section-slot-frame.is-empty {
  z-index: 0;
  border-top-style: dashed;
  border-bottom-style: dashed;
}

.section-slot-frame.is-active {
  z-index: 2;
  pointer-events: none;
  border-top-style: solid;
  border-bottom-style: solid;
}

.section-slot-content {
  grid-row: 1;
  z-index: 1;
}

.section-slot-btn {
  position: absolute;
  inset: 0;
  display: block;
  height: 100%;
  width: 100%;
  background-color: color-mix(in srgb, var(--band-color) var(--band-tint), transparent);
  cursor: pointer;
  transition: background-color 150ms ease;
}

.section-slot-btn:hover {
  background-color: color-mix(in srgb, var(--band-color) var(--band-tint-hover), transparent);
}

.section-slot-btn:focus-visible {
  outline: 2px solid var(--border-strong);
  outline-offset: -2px;
}

@media (max-width: 767px) {
  .section-band {
    grid-template-columns: minmax(0, 1fr);
  }

  .section-slot-left,
  .section-slot-right {
    display: none;
  }

  .section-slot-center {
    grid-column: 1;
    border-left-width: 0;
    border-right-width: 0;
  }

  .section-slot-content {
    grid-column: 1 !important;
  }
}
</style>
