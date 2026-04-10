import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { resolve } from "path";

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src")
    }
  },
  build: {
    lib: {
      entry: resolve(__dirname, "src/lib/index.js"),
      name: "Vue3DragTreeTable",
      formats: ["es", "umd"],
      fileName: (format) => `vue3-drag-tree-table.${format === "es" ? "es.js" : "umd.cjs"}`
    },
    rollupOptions: {
      external: ["vue"],
      output: {
        globals: {
          vue: "Vue"
        }
      }
    }
  },
  test: {
    environment: "jsdom"
  }
});
