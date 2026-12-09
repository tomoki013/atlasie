import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite";

// cf builds the Worker through this plugin (cloudflare.config.ts holds the
// Worker settings).
export default defineConfig({
  plugins: [cloudflare()],
});
