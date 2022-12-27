<template>
	<div>
		<img @click="open(project.link)" :src="project.url" alt="" class="rounded-sm object-contain object-center w-full h-full hover:scale-110" />
	</div>
</template>


<script setup>
const props = defineProps({ project: Object });

function open(url) {
	window.open(url, '_blank').focus();
}
</script>


<style>

</style>
