import { fileURLToPath, URL } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

/** Where the .NET API runs during development. Docker sets its own in `nginx.conf.template`. */
const API_URL = process.env.API_URL ?? "http://localhost:5080";
/** Set this for the build when the site lives in a folder, such as "/tracker/". */
const base = process.env.BASE_PATH ?? "/";

// The browser only ever talks to this site. /api goes on to the .NET API, so
// the session cookie is first-party and no CORS setup is needed.
const proxy = { [`${base}api`]: { target: API_URL, rewrite: (path: string) => path.slice(base.length - 1) } };

export default defineConfig({
  base,
  plugins: [vue(), tailwindcss()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  server: { port: 3000, proxy },
  preview: { port: 3000, proxy },
});
