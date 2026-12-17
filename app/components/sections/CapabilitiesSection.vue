<script setup lang="ts">
const capabilities = CAPABILITIES
</script>

<template>
  <section
    id="atuacao"
    class="relative py-24 md:py-32"
  >
    <div class="mx-auto max-w-(--ui-container) px-6">
      <div v-reveal>
        <SectionHeading
          kicker="ATUAÇÃO"
          :title="CAPABILITIES_SECTION.title"
          :description="CAPABILITIES_SECTION.description"
        />
      </div>

      <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <GlassCard
          v-for="(capability, index) in capabilities"
          :key="capability.title"
          interactive
          class="p-8"
        >
          <div v-reveal="index * 80">
            <span class="text-xs font-medium tracking-[0.25em] text-(--emerald-soft)">
              {{ String(index + 1).padStart(2, '0') }}
            </span>
            <h3 class="mt-4 font-display text-lg font-medium text-(--ice-white) md:text-xl">
              {{ capability.title }}
            </h3>
            <p class="mt-3 text-sm leading-[150%] text-(--muted-gray)">
              {{ capability.description }}
            </p>
          </div>
        </GlassCard>
      </div>
    </div>
  </section>
</template>
