<template>
	<main>
	<section
		id="hero"
		class="bg-light py-2"
		style="padding-top: 100px !important"
	>
		<div class="container-fluid">
			<div class="row p-4 align-items-center justify-content-between">
				<div class="col-md-7 order-2 order-md-1">
					<div class="row gx-2 gx-lg-3">
						<div
							class="col-6"
							data-aos="zoom-in"
							data-aos-delay="200"
						>
							<div class="mb-3">
								<img
									class="img-fluid rounded-4 hero-image"
									src="/projects/steffi-kueche1.jpeg"
									alt="Maßgefertigte moderne Küche mit Holzfronten vom Holzatelier Seyrling"
									fetchpriority="high"
								/>
							</div>
						</div>
						<div
							class="col-6"
							data-aos="zoom-in"
							data-aos-delay="400"
						>
							<div class="mb-2">
								<img
									class="img-fluid rounded-4 hero-image"
									src="/projects/steffi-kakoecke1.jpeg"
									alt="Gemütliche Kaffeeecke mit maßgefertigten Holzmöbeln"
								/>
							</div>
						</div>
						<div
							class="col-6"
							data-aos="zoom-in"
							data-aos-delay="600"
						>
							<div class="mb-2">
								<img
									class="img-fluid rounded-4 hero-image"
									src="/projects/stauraum1.jpeg"
									alt="Clevere Stauraumlösung aus Holz - Tischlerei Seyrling"
								/>
							</div>
						</div>
						<div
							class="col-6"
							data-aos="zoom-in"
							data-aos-delay="800"
						>
							<div class="mb-2">
								<img
									class="img-fluid rounded-4 hero-image"
									src="/projects/agentur1.jpeg"
									alt="Professioneller Innenausbau für Agentur - Holzarbeiten vom Tischler"
								/>
							</div>
						</div>
					</div>
				</div>
				<div
					class="col-md-5 order-1 order-md-2 p-5"
					data-aos="fade-up-left"
				>
					<div class="">
						<AnimationComponent></AnimationComponent>
						<p class="text-center lead fs-4">
							Küchen&nbsp;&nbsp;&nbsp;Türen&nbsp;&nbsp;&nbsp;Fenster&nbsp;&nbsp;&nbsp;Möbel&nbsp;&nbsp;&nbsp;Böden
						</p>
					</div>
				</div>
			</div>
		</div>
	</section>
	</main>
</template>

<script>
import AnimationComponent from "./AnimationComponent.vue";

export default {
	setup() {
		return {};
	},
	components: {
		AnimationComponent,
	},
};
</script>

<style lang="scss" scoped>
.hero-image {
	aspect-ratio: 3 / 2;
	object-fit: cover;
	object-position: center;
	width: 100%;
	height: auto;
}
</style>
