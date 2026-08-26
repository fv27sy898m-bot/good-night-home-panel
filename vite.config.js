import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Uygulama ana domainin bir alt klasöründe (ör. goodnighthome.com/admin/)
  // yayınlanacaksa bu satırı o klasörün adıyla değiştirin: base: "/admin/"
  // Ayrı bir alt alan adında (ör. panel.goodnighthome.com) yayınlıyorsanız
  // base: "/" olarak bırakın.
  base: "/admin/",
});
