const dev = process.env.NODE_ENV !== "production";
const r2 = (() => {
  try {
    return new URL(process.env.R2_PUBLIC_URL || "").host;
  } catch {
    return "";
  }
})();
const base = (extra) =>
  [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https:",
    "media-src 'self' blob: https:",
    "font-src 'self'",
    `connect-src 'self'${extra}`,
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
  ].join("; ");
const csp = base("");
const cspAdmin = base(
  " https://*.r2.cloudflarestorage.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com",
);

/** @type {import('next').NextConfig} */
export default {
  poweredByHeader: false,
  reactStrictMode: true,
  serverExternalPackages: [
    "firebase-admin",
    "@aws-sdk/client-s3",
    "@aws-sdk/s3-request-presigner",
  ],
  images: {
    remotePatterns: [
      ...(r2 ? [{ protocol: "https", hostname: r2 }] : []),
      { protocol: "https", hostname: "*.r2.dev" },
    ],
    qualities: [60, 70, 75, 80, 85],
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 414, 640, 828, 1080, 1440, 1920],
    minimumCacheTTL: 31536000,
  },
  async headers() {
    const sec = [
      { key: "Content-Security-Policy", value: csp },
      {
        key: "Strict-Transport-Security",
        value: "max-age=63072000; includeSubDomains; preload",
      },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=()",
      },
      { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
    ];
    return [
      {
        source: "/admin",
        headers: dev
          ? sec.filter((h) => h.key !== "Content-Security-Policy")
          : sec
              .map((h) =>
                h.key === "Content-Security-Policy"
                  ? { ...h, value: cspAdmin }
                  : h,
              )
              .concat([{ key: "X-Robots-Tag", value: "noindex, nofollow" }]),
      },
      {
        source: "/((?!admin).*)",
        headers: dev
          ? sec.filter((h) => h.key !== "Content-Security-Policy")
          : sec,
      },
      {
        source: "/(images|videos)/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};
