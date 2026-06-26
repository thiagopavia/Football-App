import { resolve } from "path";
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        detalle: resolve(__dirname, "src/pages/detalle-equipo/detalle.html"),
        favoritos: resolve(__dirname, "src/pages/favoritos/favoritos.html"),
        jugadores: resolve(__dirname, "src/pages/jugadores/jugadores.html")
      },
    },
  },
});