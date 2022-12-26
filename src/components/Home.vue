<template>
    <div class="h-screen w-full bg-white flex flex-col justify-center items-center">
        <p class="text-7xl font-black text-center hover:text-sky-900">Flavio Pocari</p>
        <p class="text-xl font-thin text-center pt-6">Mobile Developer | Noob</p>

        <div class="h-0.5 w-1/4 bg-black center mx-auto my-4"></div>

        <div class="flex gap-4">
            <button class="bg-[#33485e] hover:bg-black flex py-2 px-4 rounded-sm gap-2">
                <img v-bind:src="'./assets/github.png'"/> 
                <p class="font-medium text-white">GitHub</p>
            </button>

            <button class="bg-[#0faab0] hover:bg-black flex py-3 px-6 rounded-sm gap-2">
                <img v-bind:src="'./assets/github.png'"/> 
                <p class="font-medium text-white">LinkedIn</p>
            </button>
        </div>
    </div>
</template>


<script>
export default {

}
</script>
