import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://jpdentalofleander.com",
  trailingSlash: "ignore",
  build: { format: "directory" },
  devToolbar: { enabled: false },
});
