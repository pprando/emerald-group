<script setup lang="ts">
const props = defineProps<{
  reducedMotion: boolean
  webgl: boolean
}>()

const showScene = computed(() => props.webgl)
</script>

<template>
  <section
    id="inicio"
    class="relative flex min-h-svh flex-col justify-center overflow-hidden"
  >
    <div
      class="pointer-events-none absolute inset-0"
      aria-hidden="true"
    >
      <div class="absolute left-1/2 top-1/2 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--emerald-primary)/10 blur-[120px]" />
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_55%,var(--emerald-black)_100%)]" />
    </div>

    <ClientOnly>
      <div class="pointer-events-none absolute inset-0 md:left-1/2 md:right-0 md:w-3/5">
        <EmeraldScene
          v-if="showScene"
          :reduced-motion="reducedMotion"
        />
        <SceneFallback v-else />
      </div>
      <template #fallback>
        <div class="pointer-events-none absolute inset-0 md:left-1/2 md:right-0 md:w-3/5">
          <SceneFallback />
        </div>
      </template>
    </ClientOnly>

    <div class="relative mx-auto w-full max-w-(--ui-container) px-6">
      <div class="max-w-2xl py-24 md:py-32">
        <p
          v-reveal
          class="mb-6 inline-block rounded-full border border-[rgba(139,221,178,0.2)] bg-[rgba(15,35,24,0.5)] px-4 py-1.5 text-xs font-medium tracking-[0.3em] text-(--emerald-bright)"
        >
          {{ HERO.kicker }}
        </p>
        <h1
          v-reveal="100"
          class="font-display text-4xl font-semibold leading-[120%] text-(--ice-white) sm:text-5xl md:text-6xl lg:text-7xl"
        >
          {{ HERO.title }}
        </h1>
        <p
          v-reveal="200"
          class="mt-6 max-w-xl text-base leading-[150%] text-(--muted-gray) md:text-lg"
        >
          {{ HERO.description }}
        </p>
        <p
          v-reveal="300"
          class="mt-4 max-w-xl text-sm leading-[150%] text-(--emerald-soft)/80 md:text-base"
        >
          {{ HERO.complementary }}
        </p>
        <div
          v-reveal="400"
          class="mt-10 flex flex-wrap gap-4"
        >
          <AppButton href="#o-grupo">
            Conheça o grupo
          </AppButton>
          <AppButton
            href="#contato"
            variant="secondary"
          >
            Entre em contato
          </AppButton>
        </div>
      </div>
    </div>

    <div
      class="pointer-events-none absolute inset-x-0 bottom-8 flex justify-center"
      aria-hidden="true"
    >
      <a
        href="#o-grupo"
        class="pointer-events-auto flex size-10 items-center justify-center rounded-full border border-(--border-dark) text-(--muted-gray) transition-colors duration-300 hover:border-(--emerald-soft)/40 hover:text-(--emerald-bright)"
        aria-label="Rolar para a próxima seção"
      >
        <UIcon
          name="lucide:chevron-down"
          class="size-5 animate-bounce"
        />
      </a>
    </div>
  </section>
</template>
