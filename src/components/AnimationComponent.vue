<template>
	<div ref="lottieContainer" class="lottie-hero"></div>
</template>

<script>
import lottie from "lottie-web";

export default {
	name: "AnimationComponent",
	mounted() {
		const anim = lottie.loadAnimation({
			container: this.$refs.lottieContainer,
			renderer: "svg",
			loop: true, // spielt nur einmal
			autoplay: true, // startet direkt beim Laden
			path: "/animations/logo-animation_black.json", // dein Pfad
		});

		// Wenn fertig → letzter Frame bleibt sichtbar
		anim.addEventListener("complete", () => {
			anim.goToAndStop(anim.getDuration(true), true);
		});
	},
};
</script>

<style scoped>
.lottie-hero {
	width: 100%;
	height: 100%;
	transform: scale(2.5);
}
</style>
