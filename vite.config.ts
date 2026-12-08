import fs from "fs";
import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

function copyStaticAssets(): Plugin {
  return {
    name: "copy-static-assets",
    closeBundle() {
      const srcDir = path.resolve(__dirname, "assets");
      const destDir = path.resolve(__dirname, "dist/assets");
      if (fs.existsSync(srcDir)) {
        fs.cpSync(srcDir, destDir, { recursive: true, force: false });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), copyStaticAssets()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, "index.html"),
        app: path.resolve(__dirname, "app.html"),
      },
      // Treat browser importmap modules in index.html as external
      external: [
        "three",
        /^three\/.*/,
        "lenis",
      ],
    },
  },
  server: {
    port: 3000,
    open: false,
  },
});
