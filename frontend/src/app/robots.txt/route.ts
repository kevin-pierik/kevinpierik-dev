import { siteUrl } from "@/features/site";

export const dynamic = "force-static";

export function GET(): Response {
  const body = `User-Agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /
Disallow: /api/

Host: ${siteUrl}
Sitemap: ${siteUrl}/sitemap.xml
`;

  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
