import type { NextConfig } from "next";

const supabaseHost = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").hostname || undefined;
  } catch {
    return undefined;
  }
})();

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Permite abrir a versão de desenvolvimento pelo celular na mesma rede Wi-Fi.
  allowedDevOrigins: ["192.168.0.97"],
  // Fotos enviadas pelo painel ficam no Storage do Supabase.
  images: {
    remotePatterns: [
      {
        protocol: "https",
        // Só o projeto Supabase deste site (evita usar o otimizador com imagens de terceiros).
        hostname: supabaseHost ?? "*.supabase.co",
        pathname: "/storage/v1/object/public/product-images/**",
      },
    ],
  },
  // Cabeçalhos básicos de segurança em todas as páginas.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
        ],
      },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
