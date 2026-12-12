<template>
  <section class="mx-auto max-w-5xl border-t border-line px-5 py-20 text-center md:py-24">
    <div class="reveal">
      <h2 class="mx-auto max-w-[24ch] text-balance text-3xl font-bold leading-[1.15] tracking-tight md:text-4xl">{{ title }}</h2>
      <p v-if="text" class="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted">{{ text }}</p>
    </div>
    <div class="reveal mt-12">
      <slot />
    </div>
  </section>
</template>

<script setup>
defineProps({ title: String, text: String })
</script>
