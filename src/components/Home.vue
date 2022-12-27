<template>
	<div class="h-screen w-full bg-white flex flex-col justify-center items-center relative">
		<div class="absolute z-10 inset-0 flex flex-col justify-center items-center">
			
			<p class="text-7xl font-black text-center hover:text-sky-900 hover:scale-110 duration-300">Flavio Pocari</p>
			<p class="text-xl font-thin text-center pt-6 ">Mobile Developer | Noob</p>
			<div class="h-0.5 w-1/4 bg-black  mx-auto my-4"></div>

			<div class="flex gap-4">
				<button class="bg-[#33485e] flex py-3 px-4 rounded-sm gap-2 items-center justify-center hover:scale-110 duration-300" @click="openTab('https://github.com/flaviopopoff')">
					<svg class="w-4 fill-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 496 512">
						<path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"/>
					</svg>
					<p class="font-medium text-white">GitHub</p>
				</button>

				<button class="bg-[#0faab0] flex py-3 px-4 rounded-sm gap-2 items-center justify-center hover:scale-110 duration-300" @click="openTab('https://www.linkedin.com/in/flaviopopoff/')">
					<svg class="w-4 fill-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
						<path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"/>
					</svg>
					<p class="font-medium text-white">LinkedIn</p>
				</button>
			</div>
		</div>

		<div class=" self-end overflow-hidden h-full w-full  ">
			<svg class="spin-loop-anim w-2/3 lg:w-1/3 h-full ml-auto"  viewBox="0 0 513 465" fill="none" xmlns="http://www.w3.org/2000/svg">
				<g filter="url(#filter0_f_7_39)">
					<path d="M42.6379 111.039C22.2524 76.7812 48.1915 33.6111 88.0095 35.5276L429.827 51.9796C467.596 53.7974 489.757 95.2624 470.282 127.674L303.464 405.305C283.99 437.717 236.974 437.616 217.638 405.122L42.6379 111.039Z" fill="url(#paint0_linear_7_39)"/>
				</g>
				<defs>
					<filter id="filter0_f_7_39" x="0.516708" y="0.465942" width="511.973" height="464.087" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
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
		</div>
	</div>
</template>


<script setup>

function openTab(url) {
  window.open(url, '_blank').focus();
}

</script>


<style>
.spin-loop-anim {
	animation: spin 4s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
