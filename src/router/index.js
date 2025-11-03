import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";
import ImpressumView from "@/views/ImpressumView.vue";
import LinksView from "@/views/LinksView.vue";
import AOS from "aos";
import "aos/dist/aos.css";

const router = createRouter({
	history: createWebHistory(), // <-- HIER geändert
	routes: [
		{
			path: "/",
			name: "home",
			component: HomeView,
		},
		{
			path: "/impressum",
			name: "impressum",
			component: ImpressumView,
		},
		{
			path: "/links",
			name: "links",
			component: LinksView,
		},
	],
});

// Optional: AOS nur einmalig in main.js initialisieren, nicht bei jedem Route-Wechsel
router.beforeEach((to, from, next) => {
	AOS.init(); // statt init()
	next();
});

export default router;
