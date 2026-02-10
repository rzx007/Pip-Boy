import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Pip-Boy 3000",
    short_name: "Pip-Boy",
    description: "Pip-Boy 3000 Personal Information Processor",
    start_url: "/stat",
    display: "standalone",
    background_color: "#001A00",
    theme_color: "#18FF62",
    icons: [
      {
        src: "/favicon/web-app-manifest-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/favicon/web-app-manifest-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
