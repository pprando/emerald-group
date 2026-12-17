<script setup lang="ts">
withDefaults(defineProps<{
  kicker?: string
  title: string
  description?: string
  align?: 'left' | 'center'
}>(), {
  kicker: '',
  description: '',
  align: 'left'
})
</script>

<template>
  <div
    class="max-w-3xl"
    :class="align === 'center' ? 'mx-auto text-center' : ''"
  >
    <p
      v-if="kicker"
      class="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-(--emerald-soft)"
    >
      {{ kicker }}
    </p>
    <h2 class="font-display text-3xl leading-[120%] font-semibold text-(--ice-white) md:text-5xl md:leading-[120%]">
      {{ title }}
    </h2>
    <p
      v-if="description"
      class="mt-6 text-base leading-[150%] text-(--muted-gray) md:text-lg"
    >
      {{ description }}
    </p>
  </div>
</template>
