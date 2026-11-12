import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} — Full Stack Developer`,
    short_name: siteConfig.shortName,
    description:
      "Portfolio of Ganapathy Sundaram G, Full Stack Developer specializing in React, Next.js, NestJS, and Prisma.",
    start_url: "/",
    display: "standalone",
    background_color: "#05070f",
    theme_color: "#05070f",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
