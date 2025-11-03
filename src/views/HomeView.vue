<template>
	<NavbarComponent></NavbarComponent>
	<HeroComponent></HeroComponent>
	<AboutComponent></AboutComponent>
	<ProjectsComponent></ProjectsComponent>
	<ContactComponent></ContactComponent>
	<FooterComponent></FooterComponent>
</template>

<script>
import NavbarComponent from "@/components/NavbarComponent.vue";
import AboutComponent from "@/components/AboutComponent.vue";
import FooterComponent from "@/components/FooterComponent.vue";
import HeroComponent from "@/components/HeroComponent.vue";
import ProjectsComponent from "@/components/ProjectsComponent.vue";
import ContactComponent from "@/components/ContactComponent.vue";

export default {
	setup() {
		return {};
	},
	components: {
		NavbarComponent,
		AboutComponent,
		HeroComponent,
		ProjectsComponent,
		FooterComponent,
		ContactComponent,
	},
};
</script>

<style lang="scss" scoped></style>
