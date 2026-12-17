<script setup lang="ts">
const items = NAV_ITEMS
const mobileOpen = ref(false)

function onAnchorClick() {
  mobileOpen.value = false
}
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50 border-b border-(--border-dark) bg-[rgba(5,9,6,0.75)] backdrop-blur-xl">
    <div class="mx-auto flex h-16 max-w-(--ui-container) items-center justify-between px-6 md:h-20">
      <a
        href="#inicio"
        class="flex flex-col leading-none"
        aria-label="Emerald Group — início"
      >
        <span class="font-display text-lg font-semibold tracking-wide text-(--ice-white)">Emerald Group</span>
        <span class="mt-1 text-[10px] font-medium tracking-[0.35em] text-(--emerald-soft)">TECHNOLOGY GROUP</span>
      </a>

      <nav
        class="hidden lg:block"
        aria-label="Navegação principal"
      >
        <ul class="flex items-center gap-8">
          <li
            v-for="item in items"
            :key="item.anchor"
          >
            <a
              :href="item.anchor"
              class="text-sm text-(--muted-gray) transition-colors duration-200 hover:text-(--ice-white) focus-visible:text-(--ice-white)"
            >
              {{ item.label }}
            </a>
          </li>
        </ul>
      </nav>

      <button
        type="button"
        class="flex size-10 items-center justify-center rounded-md border border-(--border-dark) text-(--ice-white) lg:hidden"
        :aria-expanded="mobileOpen"
        aria-controls="menu-mobile"
        aria-label="Abrir menu"
        @click="mobileOpen = !mobileOpen"
      >
        <UIcon
          :name="mobileOpen ? 'lucide:x' : 'lucide:menu'"
          class="size-5"
        />
      </button>
    </div>

    <div
      v-show="mobileOpen"
      id="menu-mobile"
      class="border-t border-(--border-dark) bg-[rgba(5,9,6,0.95)] lg:hidden"
    >
      <nav aria-label="Navegação móvel">
        <ul class="flex flex-col px-6 py-4">
          <li
            v-for="item in items"
            :key="item.anchor"
          >
            <a
              :href="item.anchor"
              class="block border-b border-(--border-dark) py-3 text-base text-(--ice-white) transition-colors duration-200 last:border-b-0 hover:text-(--emerald-bright)"
              @click="onAnchorClick"
            >
              {{ item.label }}
            </a>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
