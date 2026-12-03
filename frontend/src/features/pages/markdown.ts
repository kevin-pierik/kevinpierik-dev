import { sectionsToMarkdown } from "@/features/sections/markdown";
import type { Section } from "@/features/sections/types";
import { absoluteUrl } from "@/features/site";

type Page = {
  title: string;
  uri: string;
  sections: Section[] | null;
};

export function pageToMarkdown(page: Page) {
  return [
    `# ${page.title}`,
    `URL: ${absoluteUrl(page.uri)}`,
    sectionsToMarkdown(page.sections),
  ]
    .filter(Boolean)
    .join("\n\n");
}
