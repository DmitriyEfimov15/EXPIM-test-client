import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import path from "node:path";
export default defineConfig({
  plugins: [react(), tailwind()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          charts: ["recharts"],
          calendar: ["react-day-picker", "date-fns"],
          forms: ["react-hook-form", "zod", "@hookform/resolvers/zod"],
          runtime: [
            "react",
            "react-dom",
            "react-router-dom",
            "@tanstack/react-query",
          ],
        },
      },
    },
  },
  resolve: { alias: { "@": path.resolve("src") } },
  server: { proxy: { "/api": process.env.API_URL || "http://127.0.0.1:8000" } },
});
