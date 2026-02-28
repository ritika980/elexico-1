import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    watch: {
      // Enable polling to improve file-change detection on some filesystems/containers
      usePolling: true,
      // You can adjust the interval if needed
      interval: 100,
    },
    hmr: {
      overlay: false,
      // Explicit HMR host helps when using IPv6/host binding
      host: "localhost",
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
