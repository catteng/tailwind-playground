import { fileURLToPath, URL } from "node:url";

import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueDevTools from "vite-plugin-vue-devtools";

import path from "path";

// https://vite.dev/config/\
export default defineConfig({
  plugins: [vue(), vueDevTools()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "@assets": fileURLToPath(new URL("./src/assets", import.meta.url)),
      //   "@core": fileURLToPath(new URL("./src/core", import.meta.url)),
      //   "@shared": fileURLToPath(new URL("./src/components/ui", import.meta.url)), // 假設你把 ui 當 shared
      //   "@features": fileURLToPath(new URL("./src/features", import.meta.url)),
      //   "@i18n": fileURLToPath(new URL("./src/core/i18n", import.meta.url)),
    },
  },
});
