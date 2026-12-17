export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', {
    getSSRProps: () => ({ class: ['reveal'] }),
    mounted(el: HTMLElement, binding: { value?: number }) {
      if (binding.value) {
        el.style.transitionDelay = `${binding.value}ms`
      }
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        el.classList.add('reveal-visible')
        return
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
      ;(el as HTMLElement & { _revealObserver?: IntersectionObserver })._revealObserver = observer
    },
    unmounted(el: HTMLElement) {
      ;(el as HTMLElement & { _revealObserver?: IntersectionObserver })._revealObserver?.disconnect()
    }
  })
})
