<template>
  <section id="top" class="relative mx-auto max-w-[1280px] overflow-hidden px-5 pt-20 pb-24 md:pt-28 md:pb-20 lg:min-h-[560px]">
    <!-- Highlights from the CV, desktop only -->
    <ul aria-hidden="true" class="hidden lg:block">
      <li v-for="(card, i) in cards" :key="card.title"
          class="card enter absolute flex w-60 items-center gap-3 p-4 text-left" :class="card.pos" :style="{ '--i': i + 2 }">
        <span class="grid size-10 shrink-0 place-items-center rounded-lg" :style="{ background: card.tint }">
          <component :is="card.icon" :size="20" weight="bold" class="text-slate" />
        </span>
        <span>
          <span class="block text-sm font-bold leading-snug">{{ card.title }}</span>
          <span class="block text-[13px] text-muted">{{ card.meta }}</span>
        </span>
      </li>
    </ul>

    <div class="relative mx-auto max-w-2xl text-center">
      <p class="enter text-[17px] font-medium text-teal-ink" style="--i: 0">Tech Lead at Cluster Reply</p>
      <h1 class="enter mt-4 text-6xl font-extrabold leading-[0.98] tracking-[-0.035em] sm:text-7xl md:text-[5.5rem]" style="--i: 1">
        Flavio Pocari
      </h1>
      <p class="enter mx-auto mt-6 max-w-lg text-lg leading-relaxed text-muted md:text-xl" style="--i: 2">
        I build Microsoft Power Platform and Azure solutions, after years of Flutter apps and a master's in cyber security.
      </p>
      <div class="enter mt-10 flex flex-wrap justify-center gap-3" style="--i: 3">
        <a v-for="(s, i) in socials" :key="s.label" :href="s.href" target="_blank" rel="noopener"
           class="btn" :class="{ 'btn-primary': i === 0 }">
          <component :is="s.icon" :size="20" weight="bold" />
          {{ s.label }}
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { PhFlowArrow, PhDeviceMobile, PhLockKey, PhFilePdf } from '@phosphor-icons/vue'
import { socials } from '../links.js'

const cards = [
  { title: 'Power Automate for Prada', meta: 'Cluster Reply', icon: PhFlowArrow, tint: '#edf1f5', pos: 'left-6 top-16 -rotate-2 xl:left-16' },
  { title: 'Witness Encryption', meta: 'Thesis, George Mason University', icon: PhLockKey, tint: '#e5f6f6', pos: 'left-0 top-80 rotate-2 xl:left-8' },
  { title: 'Yardy', meta: 'Flutter and Supabase', icon: PhDeviceMobile, tint: '#e5f6f6', pos: 'right-6 top-20 rotate-2 xl:right-16' },
  { title: 'Doc4you', meta: 'Next.js and Stripe', icon: PhFilePdf, tint: '#edf1f5', pos: 'right-0 top-[21rem] -rotate-2 xl:right-8' },
]
</script>
