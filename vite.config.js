import { fileURLToPath, URL } from "node:url";

import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueDevTools from "vite-plugin-vue-devtools";
import { createHtmlPlugin } from "vite-plugin-html";
import compression from "vite-plugin-compression";

// https://vite.dev/config/
export default defineConfig({
	plugins: [
		vue(),
		vueDevTools(),
		createHtmlPlugin({
			minify: true,
			inject: {
				data: {
					title: "Holzatelier Seyrling - Tischlerei Reith bei Seefeld",
				},
			},
		}),
		// Gzip compression for production builds
		compression({
			algorithm: "gzip",
			ext: ".gz",
			threshold: 10240, // Only compress files larger than 10kb
			deleteOriginFile: false,
		}),
		// Brotli compression for modern browsers
		compression({
			algorithm: "brotliCompress",
			ext: ".br",
			threshold: 10240,
			deleteOriginFile: false,
		}),
	],
	resolve: {
		alias: {
			"@": fileURLToPath(new URL("./src", import.meta.url)),
		},
	},
	build: {
		// Generate sourcemap for better debugging
		sourcemap: false,
		// Optimize chunks
		rollupOptions: {
			output: {
				manualChunks: {
					vendor: ["vue", "vue-router", "pinia"],
					bootstrap: ["bootstrap"],
					aos: ["aos"],
					lottie: ["lottie-web"],
				},
				// Optimize chunk file names
				chunkFileNames: "assets/js/[name]-[hash].js",
				entryFileNames: "assets/js/[name]-[hash].js",
				assetFileNames: "assets/[ext]/[name]-[hash].[ext]",
			},
		},
		// Increase chunk size warning limit
		chunkSizeWarningLimit: 600,
		// Enable CSS code splitting
		cssCodeSplit: true,
		// Minify options
		minify: "terser",
		terserOptions: {
			compress: {
				drop_console: true, // Remove console.log in production
				drop_debugger: true,
			},
		},
	},
});
