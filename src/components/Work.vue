<template>
    <div class="container mx-auto py-4 h-full w-full bg-white">
        <p class="text-lg font-bold pl-4">WORKS</p>
        <div class="h-[16px]"></div>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8 p-4">
			<ProjectCard v-for="project in projects" :project=project class="h-56 cursor-pointer hover:scale-[1.05] duration-500"></ProjectCard>
		</div>
    </div>
</template>


<script setup>
import ProjectCard from "./ProjectCard.vue"
import { ref } from 'vue'

const projects = ref([]);

projects.value = [
    {
        "title": "ChatWith",
        "link": "https://github.com/flaviopopoff/chatwith",
        "url": "https://github.com/flaviopopoff/chatwith/raw/main/doc/screenshots/chatwith.png"
    },
    {
        "title": "Sogniario",
        "link": "https://github.com/flaviopopoff/sogniario",
        "url": "https://github.com/flaviopopoff/sogniario/raw/main/doc/screenshot/image.png"
    },
];
</script>


<style>

</style>
