<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-(--border-dark) bg-(--emerald-black)">
    <div class="mx-auto max-w-(--ui-container) px-6 py-12">
      <div class="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div class="max-w-sm">
          <p class="font-display text-lg font-semibold text-(--ice-white)">
            Emerald Group
          </p>
          <p class="mt-1 text-[10px] font-medium tracking-[0.35em] text-(--emerald-soft)">
            TECHNOLOGY GROUP
          </p>
          <p class="mt-4 text-sm leading-[150%] text-(--muted-gray)">
            {{ FOOTER.description }}
          </p>
        </div>

        <nav aria-label="Navegação do rodapé">
          <ul class="grid grid-cols-2 gap-x-12 gap-y-3">
            <li
              v-for="item in NAV_ITEMS"
              :key="item.anchor"
            >
              <a
                :href="item.anchor"
                class="text-sm text-(--muted-gray) transition-colors duration-200 hover:text-(--ice-white)"
              >
                {{ item.label }}
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div class="mt-10 border-t border-(--border-dark) pt-6">
        <p class="text-xs text-(--muted-gray)">
          © {{ year }} Emerald Group. Todos os direitos reservados.
        </p>
      </div>
    </div>
  </footer>
</template>
