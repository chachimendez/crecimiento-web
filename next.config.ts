import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // El recap (/2026) vive en el proyecto de Tomi, que usa barra final. Se apaga la
  // redirección automática de Next y se repone abajo para todo el sitio menos /2026.
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      { source: "/blog/circle-acceleration-season-en", destination: "/blog/arc-acceleration-season-en", permanent: true },
      { source: "/es/blog/circle-acceleration-season", destination: "/es/blog/arc-acceleration-season", permanent: true },
      { source: "/blog/circle-acceleration-season", destination: "/blog/arc-acceleration-season-en", permanent: true },
      // El recap necesita la barra: sus estilos e imágenes usan rutas relativas.
      // El "$" evita que Vercel (barra final opcional) aplique la regla también a /2026/.
      { source: "/:recap(2026$)", destination: "/2026/", permanent: false },
      // Saca la barra final en todo el sitio, salvo /2026
      { source: "/:path((?!2026/|2026$).+)/", destination: "/:path", permanent: true },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/",
        has: [{ type: "host", value: "rosario.crecimiento.build" }],
        destination: "/rosario/index.html",
      },
      { source: "/admin", destination: "/admin/index.html" },
      { source: "/admin/", destination: "/admin/index.html" },
      // Aleph Rosario (sitio estático en public/rosario)
      { source: "/rosario", destination: "/rosario/index.html" },
      { source: "/rosario/", destination: "/rosario/index.html" },
      // Recap 2026 (proyecto de Tomi en Vercel). No agregar reglas con ":path*/": en Vercel
      // también atrapan los archivos (shared.css, img/...) y entran en bucle.
      { source: "/2026/", destination: "https://recap2026-crecimiento.vercel.app/2026/" },
      { source: "/2026/:path*", destination: "https://recap2026-crecimiento.vercel.app/2026/:path*" },
    ];
  },
};

export default nextConfig;
