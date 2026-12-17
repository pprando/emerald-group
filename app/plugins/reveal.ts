export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', {
    getSSRProps: () => ({}),
    mounted(el: HTMLElement, binding: { value?: number }) {
      el.classList.add('reveal')
      if (binding.value) {
        el.style.transitionDelay = `${binding.value}ms`
      }
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              el.classList.add('reveal-visible')
              observer.disconnect()
            }
          }
        },
        { threshold: 0.15 }
      )
      observer.observe(el)
      el.dataset.revealObserver = 'active'
      ;(el as HTMLElement & { _revealObserver?: IntersectionObserver })._revealObserver = observer
    },
    unmounted(el: HTMLElement) {
      ;(el as HTMLElement & { _revealObserver?: IntersectionObserver })._revealObserver?.disconnect()
    }
  })
})
