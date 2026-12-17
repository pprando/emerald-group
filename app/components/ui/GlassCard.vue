<script setup lang="ts">
defineProps<{
  interactive?: boolean
}>()
</script>

<template>
  <div
    class="rounded-xl border border-(--glass-border) bg-(--glass-bg) backdrop-blur-xl transition-all duration-300"
    :class="interactive
      ? 'hover:border-(--glass-border-strong) hover:bg-(--dark-emerald) hover:shadow-[0_8px_40px_rgba(0,168,107,0.12)] hover:-translate-y-1'
      : ''"
  >
    <slot />
  </div>
</template>
