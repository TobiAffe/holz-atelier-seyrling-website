<template>
	<NavbarComponent></NavbarComponent>
	<ImpressumComponent></ImpressumComponent>
</template>

<script>
import { useHead } from "@vueuse/head";
import ImpressumComponent from "@/components/ImpressumComponent.vue";
import NavbarComponent from "@/components/NavbarComponent.vue";
export default {
	components: {
		ImpressumComponent,
		NavbarComponent,
	},
	setup() {
		useHead({
			title: "Impressum | Holzatelier Seyrling - Tischlerei Reith bei Seefeld",
			meta: [
				{
					name: "description",
					content:
						"Impressum und rechtliche Informationen der Tischlerei Holzatelier Seyrling in Reith bei Seefeld, Tirol.",
				},
				{
					name: "robots",
					content: "index, follow",
				},
				{
					property: "og:title",
					content: "Impressum | Holzatelier Seyrling",
				},
				{
					property: "og:description",
					content: "Rechtliche Informationen der Tischlerei Holzatelier Seyrling.",
				},
				{
					property: "og:url",
					content: "https://www.holzatelier-seyrling.at/impressum",
				},
			],
			link: [
				{
					rel: "canonical",
					href: "https://www.holzatelier-seyrling.at/impressum",
				},
			],
		});

		return {};
	},
};
</script>

<style lang="scss" scoped></style>
