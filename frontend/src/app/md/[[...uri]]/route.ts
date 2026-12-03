import { getPage, getPageUris } from "@/features/pages/fetch";
import { pageToMarkdown } from "@/features/pages/markdown";
import { pageUri, uriSegments } from "@/features/pages/uri";

export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  const uris = await getPageUris();
  return uris.map((uri) => ({ uri: uriSegments(uri) }));
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/md/[[...uri]]">,
): Promise<Response> {
  const page = await getPage(pageUri((await params).uri));

  return new Response(`${pageToMarkdown(page)}\n`, {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
      vary: "Accept",
      "x-robots-tag": "noindex",
    },
  });
}
