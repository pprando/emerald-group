<script setup lang="ts">
const companies = COMPANIES
</script>

<template>
  <section
    id="empresas"
    class="relative py-24 md:py-32"
  >
    <div
      class="pointer-events-none absolute inset-0"
      aria-hidden="true"
    >
      <div class="absolute left-0 top-1/4 size-96 rounded-full bg-(--emerald-primary)/5 blur-[100px]" />
    </div>

    <div class="relative mx-auto max-w-(--ui-container) px-6">
      <div v-reveal>
        <SectionHeading
          kicker="EMPRESAS"
          title="Especializações que integram o grupo."
        />
      </div>

      <div class="mt-12 grid gap-8 lg:grid-cols-2">
        <GlassCard
          v-for="(company, index) in companies"
          :key="company.id"
          interactive
          class="flex flex-col p-8 md:p-10"
        >
          <div
            v-reveal="index * 100"
            class="flex h-full flex-col"
          >
            <div class="flex items-center justify-between gap-4">
              <UIcon
                :name="company.id === 'health' ? 'lucide:activity' : 'lucide:blocks'"
                class="size-8 text-(--emerald-bright)"
              />
              <span class="text-[10px] font-medium tracking-[0.3em] text-(--emerald-soft)">
                {{ company.segment }}
              </span>
            </div>

            <h3 class="mt-6 font-display text-2xl font-semibold text-(--ice-white) md:text-3xl">
              {{ company.name }}
            </h3>
            <p class="mt-2 font-display text-base text-(--emerald-soft) md:text-lg">
              {{ company.title }}
            </p>

            <p class="mt-4 whitespace-pre-line text-sm leading-[150%] text-(--muted-gray) md:text-base">
              {{ company.description }}
            </p>

            <ul class="mt-6 grid gap-2 sm:grid-cols-2">
              <li
                v-for="area in company.areas"
                :key="area"
                class="flex items-start gap-2 text-sm leading-[150%] text-(--ice-white)/80"
              >
                <UIcon
                  name="lucide:chevron-right"
                  class="mt-0.5 size-4 shrink-0 text-(--emerald-bright)"
                />
                {{ area }}
              </li>
            </ul>

            <p class="mt-auto pt-6 text-xs leading-[150%] tracking-wide text-(--emerald-soft)/80">
              {{ company.message }}
            </p>
          </div>
        </GlassCard>
      </div>
    </div>
  </section>
</template>
