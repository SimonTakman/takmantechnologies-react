import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  // Keep CRA's output folder so the existing Netlify publish directory still works.
  build: { outDir: "build" },
  test: { environment: "happy-dom" },
});
