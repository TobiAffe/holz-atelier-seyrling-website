<template>
	<section id="about" class="py-5">
		<div class="container">
			<div class="row gx-4 align-items-center justify-content-between">
				<div class="col-md-7 order-1 pb-4" data-aos="fade-up-right">
					<h2 class="display-5 fw-bold mb-4">Über Mich</h2>
					<p class="lead">
						Ich bin Tischler – der Typ mit den Holzspänen im Haar
						und dem Zollstock in der Hosentasche. Statt Plastik und
						Wegwerfware setze ich auf echtes Handwerk und Möbel, die
						Generationen überdauern.
					</p>
					<div class="py-2 rounded-4 mb-3">
						<div class="text-black">
							<svg
								class="bi bi-quote quote-icon ms-3"
								fill="currentColor"
								viewBox="0 0 16 16"
								xmlns="http://www.w3.org/2000/svg"
								aria-hidden="true"
							>
								<path
									d="M12 12a1 1 0 0 0 1-1V8.558a1 1 0 0 0-1-1h-1.388c0-.351.021-.703.062-1.054.062-.372.166-.703.31-.992.145-.29.331-.517.559-.683.227-.186.516-.279.868-.279V3c-.579 0-1.085.124-1.52.372a3.322 3.322 0 0 0-1.085.992 4.92 4.92 0 0 0-.62 1.458A7.712 7.712 0 0 0 9 7.558V11a1 1 0 0 0 1 1h2Zm-6 0a1 1 0 0 0 1-1V8.558a1 1 0 0 0-1-1H4.612c0-.351.021-.703.062-1.054.062-.372.166-.703.31-.992.145-.29.331-.517.559-.683.227-.186.516-.279.868-.279V3c-.579 0-1.085.124-1.52.372a3.322 3.322 0 0 0-1.085.992 4.92 4.92 0 0 0-.62 1.458A7.712 7.712 0 0 0 3 7.558V11a1 1 0 0 0 1 1h2Z"
								></path>
							</svg>
						</div>
						<p class="lead ms-4 me-3">
							Für mich ist ein Stück erst dann perfekt, wenn
							wirklich alles passt – Millimeter für Millimeter.
							Und wenn etwas nicht perfekt ist, dann passt es
							einfach nicht. So einfach ist das.
						</p>
					</div>
					<p class="lead">
						Ich liebe es, mit Holz zu arbeiten und kreative Lösungen
						zu finden, die sowohl funktional als auch schön sind.
						Jedes Projekt ist für mich eine neue Herausforderung,
						die ich mit Leidenschaft, Präzision und einem guten
						Schuss Humor angehe.
					</p>
					<a class="btn btn-dark mt-2 float-end" href="#contact" aria-label="Zum Kontaktformular springen"
						>Kontakt</a
					>
				</div>
				<div class="col-md-5 order-2" data-aos="fade-up-left">
					<div class="ms-md-2 ms-lg-5">
						<img
							class="img-fluid rounded-3 about-image"
							src="/flo/Flo.jpeg"
							alt="Florian Seyrling - Tischlermeister und Geschäftsführer vom Holzatelier Seyrling"
							loading="lazy"
						/>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>

<script>
export default {
	setup() {
		return {};
	},
};
</script>

<style lang="scss" scoped>
.about-image {
	object-fit: cover;
}

.quote-icon {
	width: 48px;
	height: 48px;
	margin: 0;
	padding: 0;
	opacity: 0.8;
}
</style>
