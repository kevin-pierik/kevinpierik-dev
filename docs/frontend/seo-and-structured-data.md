# SEO and structured data

The English homepage at `/` aims to be the first result for "Kevin Pierik" and to give search engines a complete, consistent picture of the person behind it.

## Metadata

`pageMetadata()` in `frontend/src/features/pages/metadata.ts` builds the metadata for every page. A page's `seo` fields in Sanity win; without them the title is the page title with the site name (the homepage uses the site name alone) and there is no description. Fill in the homepage SEO fields:

- The title leads with the name and adds the role and town, `Kevin Pierik | Frontend Developer in Hardenberg`, so it matches both a name search and a role-plus-region search.
- The description names Hardenberg and Overijssel. The About text on the page says the same, because search engines trust visible text more than metadata alone.
- A description and a canonical URL.
- `author`, `creator`, `publisher`, `application-name`, `category`, and `copyright`. The copyright year comes from the build date.
- Open Graph as a `profile` (first name, last name, username), and a large Twitter card. Other pages are an Open Graph `website`. The image comes from `frontend/src/app/opengraph-image.tsx` (see below). Next.js merges `openGraph` shallowly, so declare the complete object.
- `robots` allows indexing with large image previews.

`og:locale` is `en_US`.

## Headline

On the homepage the `<h1>` is the hero headline, "Fast, accessible websites. Clear, useful interfaces." The name and role stay close to it: in the line just above it ("Kevin Pierik, frontend developer") and in the header, where the role comes from the `settings` document. Every page shows the name and role in the header as paragraphs. The town stays out of the heading; it belongs in the title, description, and the hero's lead.

## Structured data

The homepage renders a JSON-LD `@graph`, typed with `schema-dts`, through `frontend/src/components/json-ld.tsx`. Other pages have none, except `/posts` and articles ([Posts](#posts)). The homepage graph holds:

- **WebSite**: its name, `kevinpierik.dev` as `alternateName` so Google has a site name to show, and the description in English, with the person as publisher and copyright holder.
- **ProfilePage**: the English homepage, with the person as its main entity.
- **Person**: name parts, email, address (no phone number), occupation, nationality, languages, employer (Friday Digital Agency, with its URL), schools, skills, and `sameAs` links to LinkedIn, Instagram, and GitHub.

Google Search Console reports the result under Enhancements, Profile page.

## Posts

`frontend/src/features/posts/metadata.ts` builds the metadata and JSON-LD for `/posts` and its articles the same way:

- The posts index uses the `/posts` page's metadata, like any other page. It adds a `Blog` JSON-LD node with that page's URL and SEO title, listing its posts as `BlogPosting` items. `/feed.xml` takes its channel title and description from the same page.
- A post is an Open Graph `article` with `publishedTime`, `modifiedTime`, and the author, and a `BlogPosting` node with its headline, dates, language, author (`#person`), and the website (`#website`) it is part of. Optional `seo.title` and `seo.description` fields set the page, Open Graph, and Twitter metadata; they fall back to the post title with the site name and the post description.
- Canonicals use the site's public paths.
- Posts pages use the English Open Graph image.

The site URL, name, and the `#person` and `#website` ids live in `frontend/src/features/site/index.ts`.

## Open Graph image

`frontend/src/app/opengraph-image.tsx` draws a 1200×630 PNG with a wordmark, designed on the OG image page in Figma and modelled on beside.com's: the mark 케빈 (Kevin in Korean, as in the favicon) and "Kevin Pierik", side by side and centred, black on white at 112px. The name is Geist Medium, read as a TTF from the `geist` package, because the image renderer can't read woff2. The mark is Noto Sans KR Medium from `frontend/src/features/style/fonts/noto-sans-kr-mark.ttf`, a 5 KB subset with only those two syllables, downloaded from Google Fonts with `text=케빈` (SIL Open Font License, next to it). Add characters to the subset before using them in the image. Next.js only adds the tags for that file to segments that don't set `openGraph` themselves, and every page and post does, so `pageMetadata()` and the posts metadata declare it in `openGraph.images` and `twitter.images` through `ogImage` in `frontend/src/features/site/index.ts`, which also holds its size and alt text.

## Other files

- `frontend/src/app/sitemap.ts` lists the public pages, including the posts index, and every published article. Sanity pages and articles have a `lastModified`. The posts index takes the later of its own page document and its newest article, so a new post updates it too. Its URLs match the canonicals exactly, with no trailing slash.
- `frontend/src/app/robots.txt/route.ts` allows everything except `/api/`, points to the sitemap, and declares Content Signals ([Agent discovery](agent-discovery.md)).
- `frontend/next.config.ts` permanently redirects `/nl` and everything below it to the same path without `/nl`. The site had a Dutch version there; Google still requested `/nl` and reported it as a 404 in Search Console.
- `frontend/src/app/manifest.ts` serves `/manifest.webmanifest` with the name and icons.

## Off-site signals

Ranking for a name depends mostly on what links to the site. Keep the profiles in `sameAs` linking back to https://www.kevinpierik.dev, and add new profiles to `sameAs` and `llms.txt`.
