<template>

    <!--
        <svg width="409" height="465" viewBox="0 0 409 465" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g filter="url(#filter0_f_7_39)">
        <path d="M42.6379 111.039C22.2524 76.7812 48.1915 33.6111 88.0095 35.5276L429.827 51.9796C467.596 53.7974 489.757 95.2624 470.282 127.674L303.464 405.305C283.99 437.717 236.974 437.616 217.638 405.122L42.6379 111.039Z" fill="url(#paint0_linear_7_39)"/>
        </g>
        <defs>
        <filter id="filter0_f_7_39" x="0.516712" y="0.465942" width="511.973" height="464.087" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
        <feFlood flood-opacity="0" result="BackgroundImageFix"/>
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
        <feGaussianBlur stdDeviation="17.5" result="effect1_foregroundBlur_7_39"/>
        </filter>
        <linearGradient id="paint0_linear_7_39" x1="-4.95907" y1="31.0529" x2="517.484" y2="344.968" gradientUnits="userSpaceOnUse">
        <stop stop-color="#58709F"/>
        <stop offset="1" stop-color="#0B5EFF" stop-opacity="0"/>
        </linearGradient>
        </defs>
        </svg>
    -->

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

