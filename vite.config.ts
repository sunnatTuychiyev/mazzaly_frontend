import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig(({ mode }) => {
  const isDev = mode === "development";
  const API_URL = process.env.VITE_LOCAL_API_URL || "https://api.mazzaly.uz/api";

  console.log(`🌍 [${mode}] API_URL:`, API_URL);

  return {
    server: isDev
      ? {
          host: "::",
          port: 8080,
          proxy: {
            "/api": {
              target: API_URL,
              changeOrigin: true,
              secure: true,
            },
          },
        }
      : undefined,
    
    define: {
      __API_BASE_URL__: JSON.stringify(API_URL),
    },
    
    plugins: [react()],
    resolve: {
      alias: { "@": path.resolve(__dirname, "./src") },
    },
    build: {
      outDir: "dist",
      chunkSizeWarningLimit: 1000,
      sourcemap: isDev,
    },
  };
});
