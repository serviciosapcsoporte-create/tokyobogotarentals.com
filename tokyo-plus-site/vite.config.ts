import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// `base: "./"` emite rutas relativas: el mismo build funciona tanto en la raíz
// del dominio (tokyobogotarentals.com) como en una subcarpeta de GitHub Pages
// (usada solo como vista previa mientras se conecta el DNS del cliente).
export default defineConfig({
  base: "./",
  plugins: [react()],
});
