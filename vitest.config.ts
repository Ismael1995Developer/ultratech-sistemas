import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Testes das rotas de API e das funções puras (sem navegador, sem banco: a
// Ultratech não tem banco). A LeadForge é simulada com `fetch` mockado.
export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
