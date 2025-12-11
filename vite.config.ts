// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig(({ mode }) => {
  // Env dan o‘qiydi (Vercel build paytida ham ishlaydi)
  const API_URL = process.env.VITE_LOCAL_API_URL || "https://api.mazzaly.uz/api";

  console.log("🌍 Using API_URL =", API_URL);

  return {
    server: {
      host: "::",
      port: 8080,
      proxy: {
        "/api": {
          target: API_URL,
          changeOrigin: true,
          secure: true,
        },
      },
    },
    plugins: [react()],
    resolve: {
      alias: { "@": path.resolve(__dirname, "./src") },
    },
    build: {
      outDir: "dist",
      chunkSizeWarningLimit: 1000,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              return id.toString().split('node_modules/')[1].split('/')[0].toString();
            }
          },
        },
      },
    },
  };
});
