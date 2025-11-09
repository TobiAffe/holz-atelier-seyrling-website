<template>
	<section
		id="impressum"
		class="py-5 bg-light position-relative"
		style="padding-top: 100px !important"
	>
		<div class="container">
			<button class="btn btn-dark m-3" @click="goBack" aria-label="Zurück zur Startseite">←</button>

			<h4>Impressum</h4>
			<p>
				<b
					>Angaben gemäß § 5 Abs. 1 ECG, § 25 MedienG, § 63 GewO und §
					14 UGB</b
				>
			</p>

			<p><b>Webseitenbetreiber:</b> Florian Seyrling</p>
			<p><b>Adresse:</b> Römerstraße 41, 6103 Reith bei Seefeld</p>

			<p>
				<b>UID-Nr:</b> ATU 77407708 <br />
				<b>Zuständige Gewerbebehörde:</b> Bezirkshauptmannschaft
				Innsbruck <br />
			</p>

			<p>
				<b>Kontakt:</b><br />
				Telefon: +43 664 5211299 <br />
				E-Mail:
				<a href="mailto:info@holz-atelier-seyrling.at"
					>info@holz-atelier-seyrling.at</a
				>
			</p>

			<p>
				<b>Anwendbare Rechtsvorschriften:</b>
				<a href="https://www.ris.bka.gv.at" target="_blank" rel="noopener noreferrer"
					>www.ris.bka.gv.at</a
				>
				<br />
				<b>Berufsbezeichnung:</b> Tischler
			</p>

			<p>
				<b>Online-Streitbeilegung:</b>
				Verbraucher mit Wohnsitz in Österreich oder einem anderen
				Vertragsstaat der ODR-VO haben die Möglichkeit, Streitigkeiten
				über entgeltliche Online-Käufe von Waren oder Dienstleistungen
				im Rahmen der Online-Streitbeilegung (nach OS, AStG) beizulegen.
				Die Europäische Kommission stellt hierfür eine Plattform bereit:
				<a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer">
					https://ec.europa.eu/consumers/odr
				</a>
			</p>

			<p>
				<b>Urheberrecht:</b>
				Die Inhalte dieser Webseite unterliegen – soweit rechtlich
				möglich – dem Urheberrecht und anderen Schutzrechten. Eine
				Verwendung oder Verbreitung von Inhalten, die über die
				gesetzlich zulässigen Grenzen hinausgeht, bedarf der
				ausdrücklichen schriftlichen Zustimmung des Webseitenbetreibers.
			</p>

			<p>
				<b>Haftungsausschluss:</b>
				Trotz sorgfältiger Kontrolle übernimmt der Betreiber dieser
				Webseite keine Haftung für Inhalte externer Links. Für den
				Inhalt verlinkter Seiten sind ausschließlich deren Betreiber
				verantwortlich. Sollten Sie auf Links stoßen, die auf
				rechtswidrige Inhalte verweisen, bitten wir um einen
				entsprechenden Hinweis – solche Links werden gemäß § 17 Abs. 2
				ECG umgehend entfernt.<br />
				Die Urheberrechte Dritter werden mit größtmöglicher Sorgfalt
				beachtet. Bei Bekanntwerden von Rechtsverletzungen werden die
				betreffenden Inhalte unverzüglich entfernt.
			</p>
		</div>
	</section>
</template>

<script>
export default {
	name: "ImpressumComponent",
	methods: {
		goBack() {
			this.$router.push("/");
		},
	},
};
</script>

<style scoped>
#impressum a {
	color: inherit;
	text-decoration: underline;
}
</style>
