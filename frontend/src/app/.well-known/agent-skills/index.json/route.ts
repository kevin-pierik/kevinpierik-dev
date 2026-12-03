import { createHash } from "node:crypto";

import { absoluteUrl } from "@/features/site";
import {
  siteSkill,
  siteSkillDescription,
  siteSkillName,
  siteSkillPath,
} from "@/features/site/agent-discovery";

export const dynamic = "force-static";

export function GET(): Response {
  return Response.json({
    $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
    skills: [
      {
        name: siteSkillName,
        type: "skill-md",
        description: siteSkillDescription,
        url: absoluteUrl(siteSkillPath),
        digest: `sha256:${createHash("sha256").update(siteSkill).digest("hex")}`,
      },
    ],
  });
}
