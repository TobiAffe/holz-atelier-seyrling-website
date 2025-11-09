<template>
	<NavbarComponent></NavbarComponent>
	<HeroComponent></HeroComponent>
	<AboutComponent></AboutComponent>
	<ProjectsComponent></ProjectsComponent>
	<ContactComponent></ContactComponent>
	<FooterComponent></FooterComponent>
</template>

<script>
import { useHead } from "@vueuse/head";
import NavbarComponent from "@/components/NavbarComponent.vue";
import AboutComponent from "@/components/AboutComponent.vue";
import FooterComponent from "@/components/FooterComponent.vue";
import HeroComponent from "@/components/HeroComponent.vue";
import ProjectsComponent from "@/components/ProjectsComponent.vue";
import ContactComponent from "@/components/ContactComponent.vue";

export default {
	setup() {
		useHead({
			title: "Tischlerei Reith bei Seefeld | Holzatelier Tirol | Maßmöbel vom Experten",
			meta: [
				{
					name: "description",
					content:
						"Individuelle Möbel vom Holzatelier Seyrling in Reith bei Seefeld, Tirol. Maßmöbel, Innenausbau und Tischlerei für höchste Qualität im Raum Innsbruck-Land.",
				},
				{
					name: "keywords",
					content:
						"tischlerei reith bei seefeld, tischler reith bei seefeld, holzatelier tirol, maßmöbel tirol, tischlerei innsbruck land, innenausbau holz tirol, küchen tirol, möbel nach maß",
				},
				{
					property: "og:title",
					content: "Tischlerei Reith bei Seefeld – Holzatelier Seyrling",
				},
				{
					property: "og:description",
					content:
						"Maßmöbel und Innenausbau vom Holzatelier Seyrling in Tirol. Tischlerei mit Leidenschaft für Holz.",
				},
				{
					property: "og:image",
					content: "https://www.holzatelier-seyrling.at/logo/vector/stuhl.svg",
				},
				{
					property: "og:type",
					content: "website",
				},
				{
					property: "og:url",
					content: "https://www.holzatelier-seyrling.at",
				},
				{
					name: "robots",
					content: "index, follow",
				},
			],
			link: [
				{
					rel: "canonical",
					href: "https://www.holzatelier-seyrling.at",
				},
			],
			script: [
				{
					type: "application/ld+json",
					children: JSON.stringify({
						"@context": "https://schema.org",
						"@type": "LocalBusiness",
						name: "Holz Atelier Seyrling",
						image: "https://www.holzatelier-seyrling.at/flo/Flo.jpeg",
						"@id": "https://www.holzatelier-seyrling.at",
						url: "https://www.holzatelier-seyrling.at",
						telephone: "+43 664 5211299",
						email: "info@holz-atelier-seyrling.at",
						address: {
							"@type": "PostalAddress",
							streetAddress: "Römerstraße 41",
							addressLocality: "Reith bei Seefeld",
							addressRegion: "Tirol",
							postalCode: "6103",
							addressCountry: "AT",
						},
						geo: {
							"@type": "GeoCoordinates",
							latitude: 47.2667,
							longitude: 11.1833,
						},
						openingHoursSpecification: [
							{
								"@type": "OpeningHoursSpecification",
								dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
								opens: "08:00",
								closes: "17:00",
							},
						],
						priceRange: "$$",
						sameAs: [
							"https://www.instagram.com/holzatelier_seyrling/",
						],
						description:
							"Tischlerei und Holzatelier in Reith bei Seefeld, Tirol. Spezialisiert auf maßgefertigte Möbel, Küchen, Türen, Fenster und Innenausbau.",
						areaServed: {
							"@type": "GeoCircle",
							geoMidpoint: {
								"@type": "GeoCoordinates",
								latitude: 47.2667,
								longitude: 11.1833,
							},
							geoRadius: "50000",
						},
						founder: {
							"@type": "Person",
							name: "Florian Seyrling",
							jobTitle: "Tischlermeister und Geschäftsführer",
						},
					}),
				},
			],
		});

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
