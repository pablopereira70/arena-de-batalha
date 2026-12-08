import { defineConfig } from "vite";

// base relativa: funciona tanto em https://usuario.github.io/repo/
// quanto em domínio próprio, sem hardcode do nome do repositório.
export default defineConfig({
  base: "./",
});
