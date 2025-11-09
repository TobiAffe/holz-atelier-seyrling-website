<template>
	<footer class="py-4 bg-light">
		<div class="container">
			<div class="row align-items-center">
				<div class="col-6 col-lg-9 text-center text-lg-start">
					<a
						href="/"
						class="mb-3 me-2 mb-md-0 text-body-secondary text-decoration-none lh-1"
						aria-label="Zur Startseite"
					>
						<svg
							class="bi"
							width="30"
							height="24"
							aria-hidden="true"
						>
							<use xlink:href="#bootstrap"></use>
						</svg>
					</a>
					<span class="mb-3 mb-md-0 text-body-secondary"
						>&copy; 2025 Holz Atelier Seyrling</span
					>
				</div>
				<div class="col-6 col-lg-3 navbar-expand text-center">
					<ul
						class="list-unstyled d-block d-lg-flex justify-content-center mb-3 mb-lg-0"
					>
						<li class="nav-item">
							<a
								href="/AGB.pdf"
								class="nav-link px-2 text-body-secondary"
								aria-label="Allgemeine Geschäftsbedingungen ansehen"
								>AGB</a
							>
						</li>
						<li class="nav-item">
							<a
								href="/impressum"
								class="nav-link px-2 text-body-secondary"
								aria-label="Impressum und rechtliche Informationen"
								>Impressum</a
							>
						</li>
					</ul>
				</div>
			</div>
		</div>
	</footer>
</template>

<script>
export default {};
</script>

<style lang="scss" scoped>
.nav-link {
	white-space: nowrap; /* verhindert Zeilenumbruch */
}
</style>
