import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const acceptsMarkdown = [
  { type: "header", key: "accept", value: "(.*)text/markdown(.*)" },
] as const;

const agentLinks = [
  '</llms.txt>; rel="describedby"; type="text/plain"',
  '</md>; rel="alternate"; type="text/markdown"',
  '</.well-known/ai-catalog.json>; rel="ai-catalog"; type="application/json"',
  '</.well-known/agent-skills/index.json>; rel="describedby"; type="application/json"',
].join(", ");

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    loader: "custom",
    loaderFile: "./src/features/sanity/media/image-loader.ts",
  },
  experimental: {
    turbopackRustReactCompiler: true,
    inlineCss: true,
  },

  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/posts/:slug",
          has: [...acceptsMarkdown],
          destination: "/posts/:slug/md",
        },
        { source: "/", has: [...acceptsMarkdown], destination: "/md" },
        {
          source:
            "/:uri((?!md(?:/|$)|posts/|opengraph-image|_next/|api/)[^.]+)",
          has: [...acceptsMarkdown],
          destination: "/md/:uri",
        },
      ],
    };
  },

  async redirects() {
    return [
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
      { source: "/nl", destination: "/", permanent: true },
      { source: "/nl/:path+", destination: "/:path+", permanent: true },
      {
        source: "/studio/:path*",
        destination: "https://kevinpierik.sanity.studio/:path*",
        permanent: false,
      },
    ];
  },

  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/", headers: [{ key: "Link", value: agentLinks }] },
    ];
  },
};

export default nextConfig;
