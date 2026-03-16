import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // Frontend runs on 5173 so backend can use 3000
    port: 5173,
    open: true,
    proxy: {
      // GuardLY AI backend (chatbot + dashboard)
      // Use /api/* so it doesn't conflict with frontend routes like /dashboard
      "/api": {
        target: "http://localhost:3000",
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, ""),
      },

      // Existing doc-scan backend
      "/doc-scan/api": {
        // Document scanner backend runs on 3001 by default
        target: "http://localhost:3001",
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/doc-scan/, ""),
      },
    },
  },
});