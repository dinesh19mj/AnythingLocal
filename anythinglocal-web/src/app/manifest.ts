import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AnythingLocal — Your Local World, One Platform.",
    short_name: "AnythingLocal",
    description:
      "Discover local workers, skilled professionals, shops, services, and jobs around you.",
    start_url: "/",
    display: "standalone",
    background_color: "#062D2B",
    theme_color: "#00B83F",
    orientation: "portrait-primary",
    icons: [
      {
        src: "/logos/logo-icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icons/favicon.svg",
        sizes: "64x64",
        type: "image/svg+xml",
        purpose: "maskable",
      },
    ],
  };
}
