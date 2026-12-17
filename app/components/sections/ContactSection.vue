<script setup lang="ts">
</script>

<template>
  <section
    id="contato"
    class="relative py-24 md:py-32"
  >
    <div class="mx-auto max-w-(--ui-container) px-6">
      <GlassCard class="overflow-hidden">
        <div class="relative p-8 md:p-16">
          <div
            class="pointer-events-none absolute inset-0"
            aria-hidden="true"
          >
            <div class="absolute left-1/2 top-0 size-96 -translate-x-1/2 rounded-full bg-(--emerald-primary)/10 blur-[100px]" />
          </div>

          <div class="relative mx-auto max-w-2xl text-center">
            <div v-reveal>
              <SectionHeading
                kicker="CONTATO"
                :title="CONTACT.title"
                :description="CONTACT.description"
                align="center"
              />
            </div>

            <div
              v-reveal="150"
              class="mt-10 flex justify-center"
            >
              <AppButton
                :href="`mailto:${CONTACT.email}`"
                external
              >
                <UIcon
                  name="lucide:mail"
                  class="size-4"
                />
                {{ CONTACT.email }}
              </AppButton>
            </div>

            <p
              v-reveal="250"
              class="mt-8 text-xs leading-[150%] text-(--muted-gray)"
            >
              Canais adicionais (WhatsApp, LinkedIn e Instagram) serão incluídos quando os endereços oficiais forem definidos.
            </p>
          </div>
        </div>
      </GlassCard>
    </div>
  </section>
</template>
