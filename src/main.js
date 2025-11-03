import { createApp } from "vue";
import { createPinia } from "pinia";

import App from "./App.vue";
import router from "./router";
import AOS from "aos";
import "aos/dist/aos.css";

import "bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./assets/main.css";

const pinia = createPinia();
const app = createApp(App);

app.use(router);
app.use(pinia);
app.use(AOS);

app.mount("#app");
