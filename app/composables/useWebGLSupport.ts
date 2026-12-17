export function useWebGLSupport() {
  const supported = ref(true)

  onMounted(() => {
    try {
      const canvas = document.createElement('canvas')
      supported.value = Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'))
    } catch {
      supported.value = false
    }
  })

  return { supported }
}
