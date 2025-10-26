import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path"; // ← tambahkan ini

export default defineConfig({
  base: "/syarartech.github.io/",
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'), // ← ini membuat @ menunjuk ke folder src
    },
  },
});

