<script setup lang="ts">
withDefaults(defineProps<{
  href: string
  variant?: 'primary' | 'secondary'
  external?: boolean
}>(), {
  variant: 'primary',
  external: false
})
</script>

<template>
  <a
    :href="href"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
    class="group/app-btn inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--emerald-bright) active:scale-[0.98]"
    :class="variant === 'primary'
      ? 'bg-(--emerald-primary) text-(--emerald-black) hover:bg-(--emerald-bright) shadow-[0_0_24px_rgba(0,168,107,0.25)] hover:shadow-[0_0_32px_rgba(32,217,139,0.35)]'
      : 'border border-(--border-dark) bg-(--glass-bg) text-(--ice-white) hover:border-(--emerald-soft)/40 hover:bg-(--dark-emerald)'"
  >
    <slot />
  </a>
</template>
