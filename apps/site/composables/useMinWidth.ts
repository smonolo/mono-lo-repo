interface SharedMediaQuery {
  mq: MediaQueryList
  matches: Ref<boolean>
  count: number
  handler: (e: MediaQueryListEvent) => void
}

const queries = new Map<number, SharedMediaQuery>()

export function useMinWidth(minWidth: number): Readonly<Ref<boolean>> {
  const matches = ref(false)

  if (!import.meta.client) {
    return matches
  }

  let entry: SharedMediaQuery | undefined
  let stopWatch: (() => void) | undefined

  onMounted(() => {
    entry = queries.get(minWidth)
    if (!entry) {
      const mq = window.matchMedia(`(min-width: ${minWidth}px)`)
      const state = ref(mq.matches)
      const handler = (e: MediaQueryListEvent) => {
        state.value = e.matches
      }
      mq.addEventListener('change', handler)
      entry = { mq, matches: state, count: 0, handler }
      queries.set(minWidth, entry)
    }
    entry.count++
    stopWatch = watch(
      entry.matches,
      (value) => {
        matches.value = value
      },
      { immediate: true }
    )
  })

  onBeforeUnmount(() => {
    stopWatch?.()
    if (!entry) return
    entry.count--
    if (entry.count === 0) {
      entry.mq.removeEventListener('change', entry.handler)
      queries.delete(minWidth)
    }
  })

  return matches
}
