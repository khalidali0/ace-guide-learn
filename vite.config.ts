import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Saudi Space Guide (SSG) — mobile web app
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH ?? "/",
  server: {
    host: true,
    port: 5180,
  },
  preview: {
    host: true,
    port: 5180,
  },
});
