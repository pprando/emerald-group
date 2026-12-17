<script setup lang="ts">
</script>

<template>
  <div
    class="relative flex h-full w-full items-center justify-center"
    aria-hidden="true"
  >
    <div class="absolute size-56 rounded-full bg-(--emerald-primary)/20 blur-3xl md:size-80" />
    <svg
      viewBox="0 0 200 200"
      class="relative size-44 text-(--emerald-bright) md:size-64"
      fill="none"
      stroke="currentColor"
      stroke-width="1.2"
    >
      <polygon
        points="100,18 172,60 172,140 100,182 28,140 28,60"
        opacity="0.5"
      />
      <polygon
        points="100,40 152,70 152,130 100,160 48,130 48,70"
        opacity="0.3"
      />
      <line
        x1="100"
        y1="18"
        x2="100"
        y2="182"
        opacity="0.25"
      />
      <line
        x1="28"
        y1="60"
        x2="172"
        y2="140"
        opacity="0.25"
      />
      <line
        x1="172"
        y1="60"
        x2="28"
        y2="140"
        opacity="0.25"
      />
      <circle
        cx="100"
        cy="100"
        r="6"
        fill="currentColor"
        opacity="0.8"
        stroke="none"
      />
    </svg>
  </div>
</template>
