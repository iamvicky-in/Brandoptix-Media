import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Brandoptix Media by Brandoptix",
    short_name: "Brandoptix Media",
    description:
      "Performance marketing, paid media management, social media strategy, and creative video production by Brandoptix Media.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#3E206D",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
