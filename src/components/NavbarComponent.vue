<template>
	<nav
		class="navbar bg-light navbar-expand-md fixed-top border border-grey border-2 border-top-0 border-start-0 border-end-0"
		id="mainNav"
	>
		<div class="container">
			<a class="navbar-brand" href="#hero" aria-label="Holz Atelier Seyrling - Zur Startseite">
				<img
					src="/logo/vector/stuhl.svg"
					alt="Holz Atelier Seyrling Logo"
					class="logo-svg img-fluid p-2"
				/>
			</a>

			<!-- Toggle Button für Mobile -->
			<button
				class="navbar-toggler border-0"
				type="button"
				data-bs-toggle="collapse"
				data-bs-target="#navbarNav"
				aria-controls="navbarNav"
				aria-expanded="false"
				aria-label="Navigation ausklappen"
			>
				<span class="navbar-toggler-icon"></span>
			</button>

			<!-- Navigation Links -->
			<div class="collapse navbar-collapse" id="navbarNav">
				<ul class="navbar-nav ms-auto my-2 my-md-0">
					<li class="nav-item ms-md-4">
						<a class="nav-link" href="#about">Über mich</a>
					</li>
					<li class="nav-item ms-md-4">
						<a class="nav-link" href="#projects">Projekte</a>
					</li>
					<li class="nav-item ms-md-4">
						<a class="nav-link" href="#contact">Kontakt</a>
					</li>
				</ul>
			</div>
		</div>
	</nav>
</template>

<script setup></script>

<style scoped>
.navbar {
	z-index: 1030;
}

.logo-svg {
	height: 100%;
	width: auto;
	max-height: 80px;
}

/* Navbar Links Styling */
.nav-link {
	color: #3c3c3c;
	transition: color 0.3s ease;
	font-size: 1.1rem;
}

.nav-link:hover {
	color: #000000;
}

.navbar-toggler {
	padding: 0.25rem 0.5rem;
	font-size: 1.25rem;
}

.navbar-toggler:focus {
	box-shadow: none;
}
</style>
