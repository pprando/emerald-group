<script setup lang="ts">
</script>

<template>
  <section
    id="o-grupo"
    class="relative py-24 md:py-32"
  >
    <div class="mx-auto max-w-(--ui-container) px-6">
      <div v-reveal>
        <SectionHeading
          kicker="O GRUPO"
          :title="GROUP_PRESENTATION.title"
        />
      </div>

      <div class="mt-12 grid gap-12 lg:grid-cols-5 lg:gap-16">
        <div class="space-y-6 lg:col-span-3">
          <p
            v-for="(paragraph, index) in GROUP_PRESENTATION.paragraphs"
            :key="index"
            v-reveal="index * 100"
            class="text-base leading-[150%] text-(--muted-gray) md:text-lg"
          >
            {{ paragraph }}
          </p>
        </div>

        <div
          v-reveal="200"
          class="lg:col-span-2"
        >
          <GlassCard class="p-8 md:p-10">
            <UIcon
              name="lucide:building2"
              class="size-8 text-(--emerald-bright)"
            />
            <p class="mt-6 font-display text-xl leading-[130%] font-medium text-(--ice-white) md:text-2xl">
              {{ GROUP_PRESENTATION.highlight }}
            </p>
          </GlassCard>
        </div>
      </div>
    </div>
  </section>
</template>
