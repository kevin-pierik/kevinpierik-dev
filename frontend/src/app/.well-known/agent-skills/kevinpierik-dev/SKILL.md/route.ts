import { siteSkill } from "@/features/site/agent-discovery";

export const dynamic = "force-static";

export function GET(): Response {
  return new Response(siteSkill, {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
}
