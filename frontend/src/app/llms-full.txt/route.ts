import { getPage, getPageUris } from "@/features/pages/fetch";
import { pageToMarkdown } from "@/features/pages/markdown";
import { getArticle, getArticles } from "@/features/posts/fetch";
import { articleMarkdown } from "@/features/posts/markdown";
import { llmsHeader } from "@/features/site";

export const dynamic = "force-static";

export async function GET(): Promise<Response> {
  const [pages, articles] = await Promise.all([
    getPageUris().then((uris) => Promise.all(uris.map(getPage))),
    getArticles().then((list) =>
      Promise.all(list.map(({ slug }) => getArticle(slug))),
    ),
  ]);

  const body = [
    llmsHeader,
    ...pages.map(pageToMarkdown),
    ...articles.map(articleMarkdown),
  ].join("\n\n---\n\n");

  return new Response(`${body}\n`, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
