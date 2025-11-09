<template>
	<section id="projects" class="py-5 bg-light">
		<div class="container" id="project-detail">
			<div class="row justify-content-center text-center mb-2 mb-lg-4">
				<div class="col-12 col-lg-8 col-xxl-7 text-center mx-auto">
					<h2 class="display-5 fw-bold">Meine Projekte</h2>
					<p class="lead mb-4">
						Ein kleiner Ausblick auf meine Arbeiten.
					</p>
				</div>
			</div>

			<div
				class="row py-3 align-items-center"
				id="project-detail"
				v-if="projectStore.selectedName"
			>
				<div class="col-md-6 mt-md-0 mt-4">
					<div class="mb-3 mb-lg-3">
						<img
							:src="projectStore.selectedImage"
							:alt="projectStore.selectedName + ' - Detailansicht'"
							class="img-fluid rounded-4 main-image"
							loading="lazy"
						/>
					</div>

					<div
						class="d-flex gap-2 flex-wrap"
						v-if="projectStore.selectedImages.length > 1"
					>
						<img
							v-for="(image, i) in projectStore.selectedImages"
							:key="i"
							:src="image"
							@click="projectStore.setSelectedImage(image)"
							@keydown.enter="projectStore.setSelectedImage(image)"
							@keydown.space.prevent="projectStore.setSelectedImage(image)"
							class="thumb-image"
							:alt="projectStore.selectedName + ' - Bild ' + (i + 1)"
							tabindex="0"
							role="button"
							:aria-label="'Bild ' + (i + 1) + ' von ' + projectStore.selectedName + ' anzeigen'"
							loading="lazy"
						/>
					</div>
				</div>

				<div class="col-md-6 ps-md-5">
					<div class="mb-5 mt-3 mb-lg-3">
						<h1 class="fw-bold">{{ projectStore.selectedName }}</h1>
						<p class="lead fs-4">
							{{ projectStore.selectedDescription }}
						</p>
					</div>
				</div>
			</div>

			<!-- PROJEKT-GRID -->
			<div class="row gy-4">
				<div
					v-for="(project, index) in projectStore.projects"
					:key="project.name"
					class="col-md-6 col-xl-4"
					@click="projectStore.selectProject(project)"
					@keydown.enter="projectStore.selectProject(project)"
					@keydown.space.prevent="projectStore.selectProject(project)"
					style="cursor: pointer"
					data-aos="fade-up"
					tabindex="0"
					:aria-label="'Projekt ansehen: ' + project.name"
					role="button"
				>
					<div
						class="project-item position-relative overflow-hidden rounded-4"
					>
						<img
							:src="project.images[0]"
							:alt="'Projekt: ' + project.name + ' - Tischlerei Holzatelier Seyrling'"
							class="img-fluid w-100 project-image"
							loading="lazy"
						/>
						<div
							class="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-end"
							style="
								background: linear-gradient(
									180deg,
									transparent 50%,
									rgba(0, 0, 0, 0.6) 100%
								);
							"
						>
							<div
								class="p-3 text-white w-100 d-flex justify-content-between align-items-center"
							>
								<h5 class="mb-0">
									{{ project.name }}
								</h5>
								<div class="project-click-hint me-2" aria-hidden="true">
									<i class="bi bi-arrow-right"></i>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div
					class="col-md-6 col-xl-4 project-image"
					data-aos="fade-up"
					style="cursor: pointer"
				>
					<div
						class="bg-secondary project-item text-white d-flex align-items-center justify-content-center rounded-4 w-100 h-100"
					>
						<h5 class="mb-1">Ihr Projekt hier?</h5>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>

<script>
import { projectStore } from "@/stores/projectStore";

export default {
	data() {
		return {
			projectStore: projectStore(),
		};
	},
	mounted() {
		this.projectStore.setProjects();
	},
};
</script>

<style scoped>
.main-image {
	height: 550px;
	width: 100%;
	object-fit: cover;
}

.thumb-image {
	width: 70px;
	height: 70px;
	object-fit: cover;
	cursor: pointer;
	border: 2px solid #ddd;
	border-radius: 5px;
	transition: transform 0.2s ease;
}
.thumb-image:hover {
	transform: scale(1.02);
}

.project-item {
	cursor: pointer;
	transition: transform 0.2s ease;
}

.project-item:hover {
	transform: scale(1.03);
	box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.project-image {
	object-fit: cover;
	aspect-ratio: 3 / 2;
}

/* Click-Hinweis Styling */
.project-click-hint {
	opacity: 0.7;
	transform: translateX(0);
	transition: all 0.3s ease;
	font-size: 1.5rem;
	font-weight: bold;
}

.project-item:hover .project-click-hint {
	opacity: 1;
	transform: translateX(5px);
	color: #ffffff;
}
</style>
