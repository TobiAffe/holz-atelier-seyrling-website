<template>
	<NavbarComponent></NavbarComponent>
	<ImpressumComponent></ImpressumComponent>
</template>

<script>
import ImpressumComponent from "@/components/ImpressumComponent.vue";
import NavbarComponent from "@/components/NavbarComponent.vue";
export default {
	components: {
		ImpressumComponent,
		NavbarComponent,
	},
	setup() {
		return {};
	},
};
</script>

<style lang="scss" scoped></style>
