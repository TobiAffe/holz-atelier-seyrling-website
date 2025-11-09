<template>
	<section id="contact" class="py-5">
		<div class="container">
			<div class="row text-start mb-3" data-aos="zoom-in">
				<div class="col-lg-8 col-xxl-7">
					<h2 class="display-5 fw-bold mb-3">Kontakt</h2>
					<p class="lead">Ich freue mich auf Ihre Kontaktaufnahme!</p>
				</div>
			</div>
			<div class="row justify-content-between">
				<div class="col-lg-6" data-aos="fade-up">
					<h5 class="fw-semibold mb-3">Nachricht senden</h5>
					<form @submit="submitForm" ref="contactForm">
						<!-- Web3Forms Access Key -->
						<input
							type="hidden"
							name="access_key"
							value="640528bb-a5cf-435f-ba1f-a0a01b8efc19"
						/>

						<div class="row">
							<div class="col-md-6">
								<div class="mb-3">
									<input
										class="form-control bg-light"
										placeholder="Vorname"
										type="text"
										name="first_name"
										v-model="form.firstName"
										aria-label="Vorname"
										required
									/>
								</div>
							</div>
							<div class="col-md-6">
								<div class="mb-3">
									<input
										class="form-control bg-light"
										placeholder="Nachname"
										type="text"
										name="last_name"
										v-model="form.lastName"
										aria-label="Nachname"
										required
									/>
								</div>
							</div>
							<div class="col-md-6">
								<div class="mb-3">
									<input
										class="form-control bg-light"
										placeholder="Email Adresse"
										type="email"
										name="email"
										v-model="form.email"
										aria-label="Email Adresse"
										:class="{
											'is-invalid':
												showValidationError &&
												!isContactValid,
										}"
									/>
								</div>
							</div>
							<div class="col-md-6">
								<div class="mb-3">
									<input
										class="form-control bg-light"
										placeholder="Telefonnummer"
										type="tel"
										name="phone_number"
										v-model="form.phoneNumber"
										aria-label="Telefonnummer"
										:class="{
											'is-invalid':
												showValidationError &&
												!isContactValid,
										}"
									/>
								</div>
							</div>

							<!-- Validation message for contact info -->
							<div
								v-if="showValidationError && !isContactValid"
								class="col-12"
							>
								<div class="alert alert-danger" role="alert">
									Bitte geben Sie entweder eine Email-Adresse
									oder eine Telefonnummer an.
								</div>
							</div>
						</div>
						<div class="mb-3">
							<textarea
								class="form-control bg-light"
								placeholder="Ihre Nachricht"
								rows="4"
								name="message"
								v-model="form.message"
								aria-label="Ihre Nachricht"
								required
							></textarea>
						</div>

						<!-- Bot protection -->
						<input
							type="checkbox"
							name="botcheck"
							class="hidden"
							style="display: none"
							tabindex="-1"
							autocomplete="off"
						/>

						<!-- Submit result message -->
						<div
							v-if="submitMessage"
							class="alert"
							:class="
								submitStatus === 'success'
									? 'alert-success'
									: 'alert-danger'
							"
							role="alert"
						>
							{{ submitMessage }}
						</div>

						<div class="col-md-4 ms-auto">
							<div class="d-grid">
								<button
									class="btn btn-dark"
									type="submit"
									:disabled="isSubmitting"
								>
									{{
										isSubmitting
											? "Wird gesendet..."
											: "Senden"
									}}
								</button>
							</div>
						</div>
					</form>
				</div>
				<div
					class="col-lg-5 mt-5 mt-lg-0"
					data-aos="fade-up"
					data-aos-delay="100"
				>
					<div class="mb-4">
						<h5>Telefonnummer</h5>
						<a class="text-secondary" href="tel:+436645211299"
							>+43 664 5211299</a
						>
					</div>
					<div class="mb-4">
						<h5>Email</h5>
						<a
							class="text-secondary"
							:href="'mailto:' + 'info@holz-atelier-seyrling.at'"
							>info@holz-atelier-seyrling.at</a
						>
					</div>
					<div class="mb-4">
						<h5>Standort</h5>
						<p class="text-secondary">Reith bei Seefeld - 6103</p>
					</div>
					<div class="mb-4">
						<div class="justify-content-start d-flex mb-4">
							<a
								href="https://www.instagram.com/holzatelier_seyrling/"
								class="text-black"
								target="_blank"
								rel="noopener noreferrer"
								aria-label="Folgen Sie uns auf Instagram"
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="32"
									height="32"
									fill="currentColor"
									class="bi bi-instagram"
									viewBox="0 0 16 16"
									aria-hidden="true"
								>
									<path
										d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334"
									/>
								</svg>
							</a>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>

<script>
import { ref, computed } from "vue";

export default {
	setup() {
		const form = ref({
			firstName: "",
			lastName: "",
			email: "",
			phoneNumber: "",
			message: "",
		});

		const isSubmitting = ref(false);
		const submitMessage = ref("");
		const submitStatus = ref("");
		const contactForm = ref(null);
		const showValidationError = ref(false);

		// Computed property to check if either email or phone is provided
		const isContactValid = computed(() => {
			return (
				form.value.email.trim() !== "" ||
				form.value.phoneNumber.trim() !== ""
			);
		});

		const submitForm = async (event) => {
			event.preventDefault();

			if (isSubmitting.value) return;

			// Check if either email or phone is provided
			if (!isContactValid.value) {
				showValidationError.value = true;
				return;
			}

			// Reset validation error if contact info is valid
			showValidationError.value = false;

			isSubmitting.value = true;
			submitMessage.value = "Nachricht wird gesendet...";
			submitStatus.value = "info";

			try {
				const formData = new FormData(contactForm.value);
				const object = Object.fromEntries(formData);
				const json = JSON.stringify(object);

				const response = await fetch(
					"https://api.web3forms.com/submit",
					{
						method: "POST",
						headers: {
							"Content-Type": "application/json",
							Accept: "application/json",
						},
						body: json,
					}
				);

				const result = await response.json();

				if (response.status === 200) {
					submitMessage.value =
						"Nachricht erfolgreich gesendet! Vielen Dank für Ihre Anfrage.";
					submitStatus.value = "success";

					// Reset form
					form.value = {
						firstName: "",
						lastName: "",
						email: "",
						phoneNumber: "",
						message: "",
					};

					// Hide message after 5 seconds
					setTimeout(() => {
						submitMessage.value = "";
					}, 5000);
				} else {
					console.error("Form submission error:", result);
					submitMessage.value =
						result.message ||
						"Fehler beim Senden der Nachricht. Bitte versuchen Sie es erneut.";
					submitStatus.value = "error";
				}
			} catch (error) {
				console.error("Form submission error:", error);
				submitMessage.value =
					"Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.";
				submitStatus.value = "error";
			} finally {
				isSubmitting.value = false;

				// Hide error message after 5 seconds
				if (submitStatus.value === "error") {
					setTimeout(() => {
						submitMessage.value = "";
					}, 5000);
				}
			}
		};

		return {
			form,
			isSubmitting,
			submitMessage,
			submitStatus,
			contactForm,
			submitForm,
			showValidationError,
			isContactValid,
		};
	},
};
</script>

<style lang="scss" scoped></style>
