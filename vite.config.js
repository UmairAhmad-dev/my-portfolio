import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::", // allow access from network
    port: 8080,
    hmr: {
      overlay: false, // disable error overlay in browser
    },
  },
  plugins: [
    react(), // React JSX support
    mode === "development" && componentTagger(), // lovable-tagger only in dev
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"), // use @ as src alias
    },
  },
}));
