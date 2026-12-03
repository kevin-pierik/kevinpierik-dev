import { absoluteUrl, siteName, siteUrl } from "@/features/site";
import { siteSkillPath } from "@/features/site/agent-discovery";

export const dynamic = "force-static";

const host = new URL(siteUrl).host;

const entries = [
  {
    name: "llms",
    displayName: "Site summary",
    type: "text/plain",
    path: "/llms.txt",
    representativeQueries: [
      "Who is Kevin Pierik?",
      "What does Kevin Pierik work on?",
    ],
  },
  {
    name: "llms-full",
    displayName: "Full text of every page and article",
    type: "text/plain",
    path: "/llms-full.txt",
    representativeQueries: [
      "Which projects has Kevin Pierik built?",
      "What has Kevin Pierik written about?",
    ],
  },
  {
    name: "feed",
    displayName: "Articles feed",
    type: "application/rss+xml",
    path: "/feed.xml",
    representativeQueries: [
      "What is Kevin Pierik's latest article?",
      "List Kevin Pierik's posts",
    ],
  },
  {
    name: "skill",
    displayName: "Agent skill for reading this site",
    type: "text/markdown",
    path: siteSkillPath,
    representativeQueries: [
      "How can an agent read kevinpierik.dev?",
      "How do I contact Kevin Pierik?",
    ],
  },
];

export function GET(): Response {
  return Response.json(
    {
      specVersion: "1.0",
      host: { displayName: siteName, identifier: `did:web:${host}` },
      entries: entries.map(({ name, path, ...entry }) => ({
        identifier: `urn:air:${host}:site:${name}`,
        ...entry,
        url: absoluteUrl(path),
      })),
    },
    { headers: { "access-control-allow-origin": "*" } },
  );
}
