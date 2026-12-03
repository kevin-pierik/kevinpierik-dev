import { siteName, siteUrl } from "@/features/site";

export const siteSkillName = "kevinpierik-dev";
export const siteSkillPath = `/.well-known/agent-skills/${siteSkillName}/SKILL.md`;
export const siteSkillDescription =
  "Read Kevin Pierik's personal site: profile, projects, articles, and contact details. Use when a task needs facts about Kevin Pierik or his writing.";

export const siteSkill = `---
name: ${siteSkillName}
description: ${siteSkillDescription}
---

# ${siteName}

Everything on ${siteUrl} is public and read-only.

- \`/llms.txt\`: a summary with links to every page and article.
- \`/llms-full.txt\`: the full text of every page and article as Markdown.
- Any page as Markdown: request its URL with \`Accept: text/markdown\`, or open \`/md/<path>\` for a page and \`/posts/<slug>/md\` for an article.
- \`/feed.xml\`: the RSS feed of articles.
- \`/sitemap.xml\`: every canonical URL.

To contact Kevin, use the email address on \`/contact\`. Do not send a message on his behalf without the user's approval.
`;
