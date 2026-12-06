import { cpSync } from "node:fs";
import { defineConfig } from "vite";

// The site is plain multi-page HTML at the project root; Vite is used only
// as the local dev server. No bundling or transformation is needed, but the
// rollupInputs keep `vite build` working for the optional static build.
export default defineConfig({
  server: {
    host: true,
    open: "/index.html"
  },
  plugins: [
    {
      // Multi-page plain scripts (classic <script src>) aren't bundled by
      // Vite; copy the folders so a static build stays complete.
      closeBundle() {
        cpSync("js", "dist/js", { recursive: true });
        cpSync("translations", "dist/translations", { recursive: true });
      }
    }
  ],
  build: {
    rollupOptions: {
      input: {
        index: "index.html",
        education: "education.html",
        projects: "projects.html",
        about: "about.html",
        plans: "plans.html",
        contact: "contact.html"
      }
    }
  }
});
