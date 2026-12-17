export function useMotionPreference() {
  const prefersReducedMotion = ref(false)

  onMounted(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    prefersReducedMotion.value = query.matches
    const onChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion.value = event.matches
    }
    query.addEventListener('change', onChange)
    onUnmounted(() => query.removeEventListener('change', onChange))
  })

  return { prefersReducedMotion }
}
