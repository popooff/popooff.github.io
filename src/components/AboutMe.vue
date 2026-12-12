<template>
  <SectionCard id="about" title="From mobile apps to the Microsoft cloud."
    text="At Cluster Reply I lead the Power Platform work for Prada. Before that I shipped Flutter apps and Python backends, and earned a master's in cyber security. I play CTFs and I am drawn to cryptography, blockchain and AI.">
    <ul class="mx-auto flex max-w-3xl flex-wrap justify-center gap-2">
      <li v-for="item in skills" :key="item" class="rounded-lg bg-slate-soft px-3 py-1.5 text-[15px] font-medium text-slate">{{ item }}</li>
    </ul>
  </SectionCard>
</template>

<script setup>
import SectionCard from './SectionCard.vue'

const skills = [
  'Power Automate', 'Power Apps', 'Dataverse', 'Copilot Studio', 'SharePoint Framework', 'Azure Logic Apps', 'Azure Functions',
  'Flutter', 'Python', 'FastAPI', 'Django', 'Next.js', 'Supabase', 'Solidity', 'GitHub Actions', 'Jenkins',
]
</script>
