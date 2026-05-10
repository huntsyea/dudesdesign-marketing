import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://dudesdesign.com",
  trailingSlash: "ignore",
  build: { inlineStylesheets: "auto" },
  compressHTML: true,
});
