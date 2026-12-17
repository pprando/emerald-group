<script setup lang="ts">
</script>

<template>
  <section
    id="visao"
    class="relative overflow-hidden py-24 md:py-32"
  >
    <div
      class="pointer-events-none absolute inset-0"
      aria-hidden="true"
    >
      <div class="absolute right-0 top-0 size-[30rem] rounded-full bg-(--emerald-primary)/8 blur-[120px]" />
      <div class="absolute bottom-0 left-1/4 size-72 rounded-full bg-(--emerald-bright)/5 blur-[100px]" />
    </div>

    <div class="relative mx-auto max-w-(--ui-container) px-6">
      <div v-reveal>
        <SectionHeading
          kicker="VISÃO"
          :title="VISION.title"
          align="center"
        />
      </div>

      <div class="mx-auto mt-12 max-w-3xl space-y-6 text-center">
        <p
          v-for="(paragraph, index) in VISION.paragraphs"
          :key="index"
          v-reveal="index * 100"
          class="text-base leading-[150%] text-(--muted-gray) md:text-lg"
        >
          {{ paragraph }}
        </p>
      </div>

      <p
        v-reveal="300"
        class="mx-auto mt-16 max-w-3xl text-center font-display text-2xl leading-[130%] font-medium text-(--emerald-bright) md:text-4xl"
      >
        {{ VISION.highlight }}
      </p>
    </div>
  </section>
</template>
