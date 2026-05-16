import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import path from "path"

export default defineConfig({
  // Set base to your repo name for GitHub Pages, e.g. "/cv-builder-pro/"
  // Change this to match YOUR repo name exactly
  base: process.env.GITHUB_PAGES ? "/CVBuilder-Pro/" : "/",
  plugins: [react()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "src") },
  },
  server: { port: 3000, open: true },
})
