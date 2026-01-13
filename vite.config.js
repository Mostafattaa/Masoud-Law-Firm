import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";

export default defineConfig(({ mode }) => {
  // Load correct env file depending on mode (development or production)
  loadEnv(mode, process.cwd(), "");

  return {
    base: "./",
    plugins: [react()],
    build: {
      outDir: "dist",
      sourcemap: false,
      minify: "terser",
      chunkSizeWarningLimit: 1000,
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ["react", "react-dom"],
            router: ["react-router-dom"],
            i18n: [
              "i18next",
              "react-i18next",
              "i18next-browser-languagedetector",
            ],
            helmet: ["react-helmet-async"],
            materialTailwind: ["@material-tailwind/react"],
            icons: ["@heroicons/react/24/outline", "react-icons"],
          },
        },
      },
    },
    define: {
      "process.env.NODE_ENV": JSON.stringify(mode),
    },
    server: {
      port: 5173,
      host: true,
      hmr: true,
    },
    preview: {
      port: 4173,
      host: true,
    },
    optimizeDeps: {
      include: [
        "react",
        "react-dom",
        "react-router-dom",
        "@material-tailwind/react",
        "@heroicons/react/24/outline",
        "lucide-react",
        "axios",
        "jwt-decode",
        "aos",
      ],
      exclude: ["@clerk/clerk-react"],
    },
    esbuild: {
      define: {
        global: "globalThis",
      },
      target: "es2020",
      keepNames: true,
    },
  };
});
