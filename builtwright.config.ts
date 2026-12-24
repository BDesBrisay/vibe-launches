import { defineConfig } from "builtwright";

export default defineConfig({
  // Builds the site, then serves dist/. A server already running at `url` is reused, so rebuild after an edit.
  app: { command: "npm run dev", url: "http://127.0.0.1:4391" },
  // App code: a change to these files needs a flow change too (see `npx builtwright check`).
  coverage: { include: ["components/**", "scripts/**", "*.py", "*.js", "*.css", "projects.json"] },
});
