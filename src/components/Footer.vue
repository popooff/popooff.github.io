<template>
  <footer class="mx-auto flex max-w-5xl flex-col items-center gap-4 border-t border-line px-5 py-10 sm:flex-row sm:justify-between">
    <p class="text-sm text-muted">© {{ year }} Flavio Pocari</p>
    <ul class="flex gap-1">
      <li v-for="s in socials" :key="s.label">
        <a :href="s.href" target="_blank" rel="noopener" :aria-label="s.label"
           class="grid size-10 place-items-center rounded-lg text-muted transition hover:bg-slate-soft hover:text-slate">
          <component :is="s.icon" :size="22" />
        </a>
      </li>
    </ul>
  </footer>
</template>

<script setup>
import { socials } from '../links.js'

const year = new Date().getFullYear()
</script>
