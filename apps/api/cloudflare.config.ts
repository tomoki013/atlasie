import { bindings, defineConfig, triggers } from "cf/config";

// Local-only, unconnected settings (cf CLI). The all-zero Hyperdrive id is a
// placeholder: do not deploy this as is. Staging/production need their own
// Hyperdrive id, R2 bucket, origin and Auth0 values.
// Secrets: `cf workers secrets update`; types: `cf workers types`.
// cf builds the Worker through @cloudflare/vite-plugin (vite.config.ts).

export default defineConfig({
  worker: {
    name: "travel-archive-api",
    compatibilityDate: "2026-09-05",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "src/index.ts",
    observability: {
      enabled: true,
      headSamplingRate: 0.1,
      logs: { invocationLogs: false },
    },
    triggers: [triggers.scheduled({ schedule: "*/15 * * * *" })],
    env: {
      WEB_ORIGIN: bindings.text("http://localhost:3000"),
      AUTH0_DOMAIN: bindings.text(""),
      AUTH0_AUDIENCE: bindings.text(""),
      TURNSTILE_HOSTNAME: bindings.text("localhost"),
      R2_ACCOUNT_ID: bindings.text(""),
      R2_BUCKET_NAME: bindings.text("travel-archive-local"),
      PHOTOS: bindings.r2({ name: "travel-archive-local" }),
      HYPERDRIVE: bindings.hyperdrive({
        id: "00000000000000000000000000000000",
        dev: {
          connectionString: "postgres://archive:archive@localhost:5432/archive",
        },
      }),
      WRITE_LIMITER: bindings.rateLimit({
        namespace: "1001",
        simple: { limit: 60, period: 60 },
      }),
    },
  },
});
