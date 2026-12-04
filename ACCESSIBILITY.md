# Accessibility

[kevinpierik.dev](https://www.kevinpierik.dev) should work for everyone: with a keyboard, a screen reader, a touch screen, zoom, in light or dark mode, and with reduced motion. This page explains what the site aims for, what is checked, what is not, and how to report a barrier.

## Goal

The target is [WCAG 2.2](https://www.w3.org/TR/WCAG22/) level AA. A target is not a claim: the site has not had a manual audit or a formal conformance evaluation, so it does not claim to conform.

## What is in place

- A skip link, one landmark each for the header, the main content, and the footer, and one `<h1>` per page with headings that never skip a rank.
- Every interactive element has an accessible name and a visible focus outline. Buttons, navigation pills, the copy button, and the theme toggle grow to 44px on touch screens.
- Text keeps a contrast of 4.5:1 or more in both colour schemes. The site follows the system scheme, and the toggle in the footer overrides it.
- Animations and smooth scrolling are switched off when the system asks for reduced motion, and autoplaying videos are paused.
- Images need alt text and videos need a description for screen readers before they can be published. Captions are shown when the video has a caption track.
- The mobile menu traps focus while it is open and returns it to the menu button when it closes.

## What is checked

`bun run qa` runs an automated [axe](https://github.com/dequelabs/axe-core) check with the WCAG 2.0, 2.1, and 2.2 A and AA rules on every page in the sitemap, in light and in dark mode, in Chromium. It also checks that each page has exactly one `<h1>` and that the mobile menu returns focus.

## What is not checked

- Automated checks find only part of the possible barriers. Testing with a screen reader, speech input, or magnification has not been recorded.
- Browsers other than Chromium are not tested automatically.
- Alt text, video descriptions, and captions come from the content in Sanity, and their quality depends on the editor.

## Report a barrier

Tell me if something on the site is hard or impossible to use:

- [Open an issue](https://github.com/kevin-pierik/kevinpierik-dev/issues/new), or
- email [hello@kevinpierik.dev](mailto:hello@kevinpierik.dev).

It helps to know the page, what you tried to do, what happened, and the browser, operating system, and assistive technology you use. Screenshots and recordings are optional. You never need to explain a disability.

You get a reply within a week. After that, the barrier is tracked as a GitHub issue, with a workaround when there is one, and you can check the fix once it is live.

## Contributing

Changes to the interface keep the checks above passing. Run `bun run qa` before you push, and try the change with the keyboard in a real browser. The rules for landmarks and focus, heading ranks, and colour contrast are in [`.agents/rules/frontend`](.agents/rules/frontend), and coding agents follow them through [`AGENTS.md`](AGENTS.md).

## Ownership

Kevin Pierik keeps this page and the site's accessibility up to date. Suggestions for this page are welcome in an issue.
