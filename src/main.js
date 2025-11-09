import { createApp } from "vue";
import { createPinia } from "pinia";
import { createHead } from "@vueuse/head";

import App from "./App.vue";
import router from "./router";
import AOS from "aos";
import "aos/dist/aos.css";

import "bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./assets/main.css";

const pinia = createPinia();
const head = createHead();
const app = createApp(App);

app.use(router);
app.use(pinia);
app.use(head);
app.use(AOS);

app.mount("#app");

// Emit render event for prerendering
document.dispatchEvent(new Event("render-event"));
