<script setup lang="ts">
const { prefersReducedMotion } = useMotionPreference()
const { supported: webgl } = useWebGLSupport()
</script>

<template>
  <main aria-label="Emerald Group">
    <HeroSection
      :reduced-motion="prefersReducedMotion"
      :webgl="webgl"
    />
    <GroupSection />
    <CompaniesSection />
    <CapabilitiesSection />
    <VisionSection />
    <ContactSection />
  </main>
</template>
