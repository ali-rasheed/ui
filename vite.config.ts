import { fileURLToPath } from "node:url"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "vite"

// Serves playground/, a page for trying the components. Not part of the package.
export default defineConfig({
  root: "playground",
  base: "./",
  plugins: [tailwindcss()],
  resolve: {
    alias: {
      "@ali-rasheed/ui": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
})
