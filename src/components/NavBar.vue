<template>
  <header class="sticky top-0 z-40 bg-white/90 backdrop-blur-md">
    <nav aria-label="Primary" class="mx-auto flex h-16 max-w-5xl items-center justify-end px-5">
      <div class="flex items-center gap-6">
        <a v-for="item in items" :key="item.href" :href="item.href" class="font-medium text-muted transition-colors hover:text-ink">{{ item.label }}</a>
      </div>
    </nav>
  </header>
</template>

<script setup>
const items = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#work' },
]
</script>
