import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Pixel & Code — AI and Software Engineering",
    short_name: "Pixel&Code",
    description:
      "AI engineering, custom software, enterprise platforms and real estate software from Dubai.",
    start_url: "/",
    display: "standalone",
    background_color: "#090909",
    theme_color: "#090909",
    lang: "ar",
    dir: "rtl",
    icons: [
      {
        src: "/brand/pixelandcode-logo.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
