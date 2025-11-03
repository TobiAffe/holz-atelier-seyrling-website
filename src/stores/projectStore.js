import { defineStore } from "pinia";

export const projectStore = defineStore("projectStore", {
	state: () => ({
		selectedImages: [],
		selectedImage: null,
		selectedName: "",
		selectedDescription: "",
		projects: [],
	}),

	actions: {
		// Hilfsfunktion: WebP-Pfad zu hochauflösendem JPEG-Pfad konvertieren
		convertToHighResPath(webpPath) {
			// Von /projects/small/bildname.webp zu /projects/bildname.jpeg
			return webpPath
				.replace("/projects/small/", "/projects/")
				.replace(".webp", ".jpeg");
		},

		selectProject(project) {
			this.selectedImages = project.images;
			// Erstes Bild als hochauflösende JPEG-Version setzen
			this.selectedImage = this.convertToHighResPath(project.images[0]);
			this.selectedName = project.name;
			this.selectedDescription =
				project.description || "Beschreibung kommt bald.";

			const element = document.getElementById("project-detail");
			if (element) {
				element.scrollIntoView({ behavior: "smooth" });
			}
		},

		// Action für Thumbnail-Klick: WebP-Pfad zu hochauflösender JPEG-Version
		setSelectedImage(webpPath) {
			this.selectedImage = this.convertToHighResPath(webpPath);
		},

		setProjects() {
			this.projects = [
				{
					name: "Maximal Stauraumküche",
					images: [
						"/projects/small/tom-kueche1.webp",
						"/projects/small/tom-kueche2.webp",
						"/projects/small/tom-kueche3.webp",
					],
					description:
						"Moderne Küche mit Charakter: Diese Küche vereint klare Linien, natürliche Materialien und durchdachte Funktionalität. Betonoptik trifft auf warmes Echtholz – ein spannender Kontrast, der zeitlos wirkt und gleichzeitig Gemütlichkeit ausstrahlt.",
				},
				{
					name: "Beton Küche",
					images: [
						"/projects/small/kueche-david-1.webp",
						"/projects/small/kueche-david-2.webp",
					],
					description:
						"Betonoptik und Eiche ergeben hier eine schöne Mischung aus modern und gemütlich. Die Fronten sind grifflos und alles wirkt sauber aufeinander abgestimmt. Die massive Arbeitsplatte macht die Küche robust und alltagstauglich. Praktisch geplant, hochwertig gebaut – ein Raum, in dem man gerne kocht und Zeit verbringt.",
				},
				{
					name: "Weiß Grün Schön Küche",
					images: [
						"/projects/small/ibk-kueche1.webp",
						"/projects/small/ibk-kueche2.webp",
						"/projects/small/ibk-kueche3.webp",
					],
					description:
						"Diese Küche setzt auf schlichtes Design und saubere Verarbeitung. Die matten, grifflosen Fronten in Weiß wirken ruhig und zeitlos, während die dunkle Arbeitsplatte einen schönen Kontrast bildet und im Alltag viel aushält. Hinter der klaren Optik steckt praktische Planung – mit gut genutztem Stauraum und sauber integrierten Geräten. Unauffällig, aber hochwertig und funktional.",
				},

				// TÜREN & SCHRÄNKE (3)
				{
					name: "Stauraum",
					images: [
						"/projects/small/stauraum1.webp",
						"/projects/small/stauraum2.webp",
						"/projects/small/stauraum3.webp",
					],
					description:
						"Dieses raumhohe Regal nutzt eine bestehende Nische passgenau aus und verbindet Stauraum mit klarer Optik. Weiße Fronten und offene Fächer sorgen für ein leichtes, modernes Erscheinungsbild. Die integrierte Schiebetür fügt sich nahtlos ein und zeigt die präzise Ausführung. Ein funktionales Möbelstück, das sich unaufdringlich in den Raum einfügt – maßgefertigt vom Holz Atelier Seyrling.",
				},
				{
					name: "Gewerbe: Retro Timber",
					images: [
						"/projects/small/retro-2.webp",
						"/projects/small/retro-3.webp",
						"/projects/small/retro-4.webp",
					],
					description:
						"Massives Altholz trifft auf moderne Klarheit. Die Regalanlage kombiniert rustikale Maserung mit klaren Linien und dunklen Steinwänden. Das eingelassene RetroTimer-Logo setzt einen dezenten, aber prägenden Akzent. Tradition und modernes Design in einem stimmigen Raumkonzept – funktional, charaktervoll und atmosphärisch.",
				},
				{
					name: "Bücherparkplatz",
					images: [
						"/projects/small/kieferschrank1.webp",
						"/projects/small/kieferschrank2.webp",
						"/projects/small/kieferschrank3.webp",
					],
					description:
						"Dieses Regal wurde passgenau in den Flur eingebaut und nutzt den Platz bis unter die Decke. Massives Kiefernholz sorgt für warme Ausstrahlung und eine lebendige Maserung. Die klare Aufteilung bietet viel Stauraum für Bücher und bleibt dennoch leicht und wohnlich in der Wirkung. Ein langlebiges Möbelstück, das den Raum nicht nur füllt, sondern prägt.",
				},

				// TISCHE & MÖBEL (3)
				{
					name: "Epoxy? Nein Danke!",
					images: [
						"/projects/small/tom-tisch1.webp",
						"/projects/small/tom-tisch2.webp",
						"/projects/small/tom-tisch3.webp",
						"/projects/small/tom-tisch4.webp",
					],
					description:
						"Ein Tisch mit Geschichte: Gefertigt aus über 100 Jahre alten Eichenbrettern, verleimt und verzugsfrei verarbeitet. In der Mitte sitzt eine flächenbündig eingelassene, gelaserte Stahlplatte – präzise und edel. Stahlverbinder schließen natürliche Risse sauber zusammen. Robust, charaktervoll und einzigartig.",
				},
				{
					name: "Schöhnheit in Eiche",
					images: [
						"/projects/small/schohnheit-in-eiche1.webp",
						"/projects/small/schohnheit-in-eiche2.webp",
					],
					description:
						"Mattschwarze Fronten und Eichenholz schaffen einen zeitlosen Look, klare Linien und griffloses Design sorgen für Ruhe und Ordnung. Die dunkle Arbeitsplatte ist robust und pflegeleicht, während Details wie die offene Glasecke Funktion und Stil verbinden. Eine Küche, die zugleich modern, gemütlich und durchdacht ist.",
				},

				// BADEZIMMER & WC (3)
				{
					name: "Schattenfuge Türe",
					images: ["/projects/small/martin-tuere1.webp"],
					description:
						"Schlichte Eleganz im Detail: Nahtlos integriert und auf Maß gefertigt – diese flächenbündige Tür fügt sich perfekt in die Wand ein. Klare Linien, präzise Ausführung und hochwertige Materialien sorgen für ein modernes, ruhiges Raumgefühl.",
				},
				{
					name: "Klein und Fein",
					images: [
						"/projects/small/steffi-wc1.webp",
						"/projects/small/steffi-wc2.webp",
						"/projects/small/steffi-wc3.webp",
						"/projects/small/steffi-wc4.webp",
					],
					description:
						"Kompaktes Badmöbel aus amerikanischem Kirschbaum – funktional und elegant. Offene Ablage und integriertes Handtuchfach bieten praktische Nutzung, ohne das klare Design zu unterbrechen. Warme Holzmaserung trifft auf glatte Steinflächen – modern, reduziert und handwerklich präzise umgesetzt.",
				},
				{
					name: "Griffloses Bad",
					images: ["/projects/small/tom-bad1.webp"],
					description:
						"Modern, warm und funktional: Dieses Bad kombiniert massive Eiche mit dunklen Fronten. Klare Linien sorgen für Ruhe, hochwertige Materialien für Wärme. Alle Möbel sind passgenau gefertigt, der beleuchtete Spiegel vergrößert den Raum optisch. Ein Bad, das Alltagstauglichkeit und Handwerksqualität vereint.",
				},
				{
					name: "TipiTip ON",
					images: [
						"/projects/small/wasch1.webp",
						"/projects/small/wasch2.webp",
						"/projects/small/wasch3.webp",
					],
				},

				// TREPPEN & STUFEN (3)
				{
					name: "Das Fitnessstudio des Alltags",
					images: [
						"/projects/small/tom-stiege1.webp",
						"/projects/small/tom-stiege2.webp",
						"/projects/small/tom-stiege3.webp",
					],
					description:
						"Freischwebende Treppe aus massiver Eiche – präzise in die Architektur integriert. Die natürliche Maserung setzt einen warmen Kontrast zu weißen Wänden und dunklem Boden. Ein durchgehendes Holzgeländer sorgt für Rhythmus, LED-Lichter betonen die Form bei Nacht. Leicht, handwerklich stark und jeden Tag ein Blickfang.",
				},
				{
					name: "Stufen, Stufen, Stufen!",
					images: [
						"/projects/small/stufe1.webp",
						"/projects/small/stufe2.webp",
					],
					description:
						"Moderne Treppe aus massiver Buche – schlicht, geometrisch und präzise gefertigt. Klare Linien treffen auf warme Holzstruktur, jede Stufe wurde passgenau eingebaut. Der natürliche Ton setzt einen schönen Kontrast zu Beton und Stein. Robust, zeitlos und handwerklich sauber – eine Treppe mit Charakter.",
				},
				{
					name: "Schräge? Kein Problem!",
					images: [
						"/projects/small/tom-schraege1.webp",
						"/projects/small/tom-schraege2.webp",
					],
					description:
						"Unter der modernen Eichentreppe verbirgt sich passgenauer Stauraum. Grifflos und weiß fügt er sich nahtlos unter die Stufen ein. Flächenbündige Türen zeigen, wie präzise auch schwierige Nischen genutzt werden können. Praktisch, unauffällig und elegant gelöst.",
				},

				// WOHNRÄUME & INNENAUSBAU (3)
				{
					name: "Stube zum Mitnehmen",
					images: [
						"/projects/small/stube1.webp",
						"/projects/small/stube2.webp",
						"/projects/small/stube3.webp",
					],
					description:
						"Gemütlich und echt Tirolerisch: Diese Stube aus massiver Kiefer mit dunklen Zierhölzern steht für traditionelles Handwerk und Wärme. Geschwungene Formen, rustikale Details und weiche Polster schaffen einen Raum zum Ankommen. Vom Eckbankprofil bis zum Fensterrahmen ist alles mit Liebe geplant und gebaut – ein Stück Heimat für jeden Tag.",
				},
				{
					name: "Gewerbe: Gartenhütte unter 15m²",
					images: [
						"/projects/small/haus1.webp",
						"/projects/small/haus2.webp",
						"/projects/small/haus3.webp",
						"/projects/small/haus4.webp",
						"/projects/small/haus5.webp",
						"/projects/small/haus6.webp",
					],
					description:
						"Dieses Gartenhaus zeigt, wofür das Holz Atelier Seyrling steht: präzises Handwerk, klare Linien und alpine Tradition neu interpretiert. Vertikale Fichtenverschalung, geölte Oberfläche und trapezförmiger Grundriss sorgen für Charakter und Individualität. Dachdetails und Fenster in klassischer Optik greifen Tiroler Bautradition auf – modern und reduziert umgesetzt. Ein kleines Haus mit viel Liebe zum Detail.",
				},
				{
					name: "Gewerbe: Parkett Agentur",
					images: [
						"/projects/small/agentur1.webp",
						"/projects/small/agentur2.webp",
						"/projects/small/agentur3.webp",
						"/projects/small/agentur4.webp",
					],
					description:
						"Moderner Empfangsbereich mit klarer Gestaltung und hochwertiger Ausführung. Eichenholz, weiße Flächen und gezielte Beleuchtung sorgen für eine warme und professionelle Atmosphäre. Der maßgefertigte Tresen kombiniert massives Holz mit geometrischen Formen und wird sofort zum Blickfang. Vertikale Holzlattung an Wand und Decke schafft Struktur, LED-Lichtbänder setzen das Material in Szene. Gemeinsam mit dunklen Akzenten und passendem Boden ergibt sich ein stimmiges Gesamtbild aus Wärme und Modernität.",
				},

				// SPEZIELLE PROJEKTE (3)
				{
					name: "Gewerbe: Golf Club Wildmoos ",
					images: [
						"/projects/small/golf1.webp",
						"/projects/small/golf2.webp",
						"/projects/small/golf3.webp",
						"/projects/small/golf4.webp",
						"/projects/small/golf5.webp",
						"/projects/small/golf6.webp",
					],
					description:
						"Helle Stoffe und warmes Holz sorgen für eine freundliche Atmosphäre mit Ausblick ins Grüne. Die maßgefertigte Eckbank wurde millimetergenau eingepasst und geht mit ihrer sanften Rundung harmonisch in den Raum über – ideal für gemeinsames Sitzen. Präzise gearbeitete Schattenfugen lassen die Konstruktion leicht und schwebend wirken. Zusammen mit den klaren Linien und hochwertigen Materialien ergibt das ein modernes, gemütliches Gesamtbild.",
				},
				{
					name: "Little Pony",
					images: [
						"/projects/small/littlepony-1.webp",
						"/projects/small/littlepony-2.webp",
						"/projects/small/littlepony-3.webp",
					],
					description:
						"Massiver Nussbaum und edle Polsterung in einem stimmigen Ensemble: Der Tisch besticht durch klare Linien und markante Maserung, das Stahlgestell bringt Stabilität und Eleganz. Die grün gepolsterte Sitzbank passt perfekt dazu und lädt sofort zum Sitzen ein. Ein Möbelstück mit Charakter – warm, funktional und stilvoll zugleich.",
				},
				{
					name: "Kakaoecke",
					images: [
						"/projects/small/steffi-kakoecke1.webp",
						"/projects/small/steffi-kakaoecke2.webp",
					],
					description:
						"Maßgefertigte Polsterbank am Kamin – gemütlich und funktional zugleich. Klare Form, weiche Stoffe in warmen Tönen und präzise Verarbeitung sorgen für hohen Sitzkomfort. Farbige Kissen setzen persönliche Akzente. Ein Platz zum Ankommen und Verweilen.",
				},

				// WEITERE PROJEKTE (Rest)
				{
					name: "Essenz aus Hell und Hell",
					images: [
						"/projects/small/steffi-kueche1.webp",
						"/projects/small/steffi-kueche2.webp",
					],
					description:
						"Naturmaterialien treffen auf moderne Klarheit. Eichenfurnier und Steinoptik bilden einen ruhigen Kontrast, alles grifflos, präzise und mit indirekter Beleuchtung stimmig umgesetzt. Langlebig, funktional und ästhetisch – eine Küche, die sich zurücknimmt und den Alltag trotzdem schöner macht.",
				},
				{
					name: "Eng und Fein",
					images: [
						"/projects/small/sam1.webp",
						"/projects/small/sam2.webp",
						"/projects/small/sam3.webp",
						"/projects/small/sam4.webp",
					],
					description:
						"Eckbank aus massiver Eiche kombiniert mit schlichten weißen Elementen – platzsparend und gemütlich. Die geölte Oberfläche bringt die Maserung zur Geltung, schwarze Griffe und feine Fugen setzen dezente Akzente. Funktional und hochwertig verarbeitet – ein Empfangsbereich, der mit Wärme und Klarheit überzeugt.",
				},
				{
					name: "Schrank fürs Dunkle",
					images: [
						"/projects/small/walter1.webp",
						"/projects/small/walter2.webp",
						"/projects/small/walter3.webp",
					],
				},
				{
					name: "Wo ist meine Waschmaschine?",
					images: [
						"/projects/small/waschverbau1.webp",
						"/projects/small/waschverbau2.webp",
					],
				},
				{
					name: "Entspannen",
					images: ["/projects/small/liegen1.webp"],
					description:
						"Ergonomisch geformt und aus massiver Lärche gefertigt: Diese Liege verbindet Komfort und Ästhetik. Die fließende Form passt sich dem Körper an, die warme Holzoberfläche sorgt für Ruhe und Wohlbefinden. Ideal für Spa-, Wohn- oder Ruhebereiche – handwerklich präzise gebaut und ein Genuss zum Liegen wie zum Anschauen.",
				},
				{
					name: "Abstellraum + 1",
					images: [
						"/projects/small/martin-schiebeture1.webp",
						"/projects/small/martin-schiebeture2.webp",
					],
					description:
						"Schlicht, modern und sauber umgesetzt. Die flächenbündige Schiebetür geht fast nahtlos in die Wand über und sorgt für ein ruhiges Gesamtbild. Eingelassene Griffmuscheln und die verdeckte Laufschiene zeigen die Liebe zum Detail. Unauffällig im Design, aber spürbar in der Qualität.",
				},
				{
					name: "Wo Abwurfschacht?",
					images: [
						"/projects/small/ab1.webp",
						"/projects/small/ab2.webp",
					],
				},
				{
					name: "Alt und Holz",
					images: [
						"/projects/small/klosterwand1.webp",
						"/projects/small/klosterwand-2.webp",
					],
					description:
						"Dieser Raumteiler aus aufbereitetem Altholz bringt Wärme und Charakter in den Raum. Die sichtbare Holzstruktur erzählt von seiner Geschichte und macht jedes Stück einzigartig. Traditionelles Handwerk trifft auf klare, funktionale Gestaltung: Vertikale und diagonale Streben sorgen für Stabilität und rustikale Optik, die dunkle Abdeckung setzt einen eleganten Akzent. Ein echtes Statement – natürlich, beständig und mit Liebe zum Detail gefertigt.",
				},
				{
					name: "Terrasse",
					images: [
						"/projects/small/terrasse1.webp",
						"/projects/small/terrasse2.webp",
						"/projects/small/terrasse3.webp",
						"/projects/small/terrasse4.webp",
					],
				},
			];
		},
	},
});
