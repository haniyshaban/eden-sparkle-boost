import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
// The preview build is opened from a folder of its own, so its files are linked relatively
const relativeImages = {
  name: "relative-images",
  transform: (code: string, id: string) => (id.includes("/src/") ? code.replaceAll('"/images/', '"./images/') : null),
};

export default defineConfig(({ mode }) => ({
  base: mode === "preview" ? "./" : "/",
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), mode === "development" && componentTagger(), mode === "preview" && relativeImages].filter(Boolean),
  build: {
    manifest: true,
    rollupOptions: mode === "preview" ? { output: { inlineDynamicImports: true } } : {},
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
