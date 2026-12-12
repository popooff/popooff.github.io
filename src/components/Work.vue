<template>
  <SectionCard id="work" title="Side projects people actually use."
    text="Products I designed and built on my own, from the database to the store listing.">
    <ul class="mx-auto grid max-w-3xl gap-6 text-left md:grid-cols-2">
      <li v-for="p in projects" :key="p.title">
        <a :href="p.link" target="_blank" rel="noopener" class="card group block h-full overflow-hidden transition hover:-translate-y-1">
          <div class="grid h-36 place-items-center" :style="{ background: p.tint }">
            <component :is="p.icon" :size="56" weight="duotone" class="text-slate" />
          </div>
          <div class="p-6">
            <p class="text-sm font-semibold text-teal-ink">{{ p.kind }}</p>
            <h3 class="mt-1 flex items-center justify-between text-2xl font-bold">
              {{ p.title }}
              <PhArrowUpRight :size="22" weight="bold" class="text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
            </h3>
            <p class="mt-3 leading-relaxed text-muted">{{ p.text }}</p>
            <p class="mt-4 text-sm font-medium">{{ p.stack }}</p>
          </div>
        </a>
      </li>
    </ul>
  </SectionCard>
</template>

<script setup>
import { PhArrowUpRight, PhMapPin, PhFilePdf } from '@phosphor-icons/vue'
import SectionCard from './SectionCard.vue'

const projects = [
  {
    title: 'Yardy', link: 'https://yardy.it', kind: 'Mobile app', icon: PhMapPin, tint: '#e5f6f6',
    text: 'A local social platform used in some Italian universities. Share what is happening nearby, join groups and find places on a map.',
    stack: 'Flutter and Supabase',
  },
  {
    title: 'Doc4you', link: 'https://doc4you.app', kind: 'Web app', icon: PhFilePdf, tint: '#edf1f5',
    text: 'A marketplace where students buy and sell PDF notes, with guest checkout, expiring download links and a seller dashboard.',
    stack: 'Next.js, React, Supabase and Stripe',
  },
]
</script>
