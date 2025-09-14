// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightThemeBlack from "starlight-theme-black";

// https://astro.build/config
export default defineConfig({
  integrations: [
    starlight({
      plugins: [
        starlightThemeBlack({
          navLinks: [
            {
              label: "🦊 FennecJS/ui",
              link: "/",
            },
          ],
          //optional
          footerText:
            "The source code is available on [GitHub](https://github.com/fennecjs/ui).",
        }),
      ],
      title: "My Docs",
    }),
  ],
});
