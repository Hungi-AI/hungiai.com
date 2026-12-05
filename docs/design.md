# hungiai.com: product site and blog

Status: draft for owner review, 2026-12-03.

## Intent

Hungi now has its own GitHub org (Hungi-AI) and domain (hungiai.com). The product needs a public home of its own
instead of a page on the founder's site (`xdev.asia/app/hungi-ai/`). People who find Hungi, mostly Vietnamese
learners, should understand in one screen what Hungi is and download it. Later the same site carries a blog.

## Goals

- A public repo in the Hungi-AI org holding the site source.
- A product page in four languages: Vietnamese, English, Japanese, Chinese. They match the app's own interface
  languages (`app/src/i18n/catalog`: vi, en, ja, zh).
- Download buttons: App Store now; Google Play once the app is out of closed testing.
- A blog structure in all four languages, ready for the first posts. It does not need posts at launch.
- Served at `https://hungiai.com`, fully static: no server, no database, no backend code.

## Non-goals (v1)

- No CMS, comments, newsletter, accounts, or search.
- ~~The legal pages stay on xdev.asia.~~ Changed 2026-12-05: terms, privacy, account deletion and support now live
  here too (`/<lang>/terms/` and so on); the text is the Hungi part of the xdev.asia pages (`content/legal/`).
- The page `xdev.asia/app/hungi-ai/` stays as it is. Redirecting it here is a later, separate change in
  `xdev-asia/site`.

## Anti-goals

- Claiming a feature, a language course, or a platform that the shipped app does not have.
- Analytics, trackers, or cookies. xdev.asia has none, and Hungi keeps that standard.
- A slow first screen, or a language switch that lands on a 404.

## Constraints

- Next.js with static export (`output: 'export'`): the build produces plain files only. Owner decision.
- Hosting: Cloudflare Pages, free plan. The `hungiai.com` zone is already on Cloudflare (Free plan). Creating the
  Pages project and the DNS records for `hungiai.com` and `www` needs the owner's approval when deploying.
- Budget: no paid services.
- The repo is public, so no secrets, tokens, or private assets in it. The site must not depend on the private
  `@xdev-asia/ui` package.

## Approaches considered

| Approach | Trade-off |
|---|---|
| A. Astro + Cloudflare Pages | Best fit for content and multilingual blogs, light build. Not chosen. |
| B. Hand-written HTML + GitHub Pages | Fewest tools, but four languages plus a blog means hand-copying layout and text. Not chosen. |
| **C. Next.js static export + Cloudflare Pages** | **Chosen by the owner.** Familiar React stack, room to grow. Static export only: no server features (no middleware, no ISR, no API routes, no next/image optimisation). |

## Decided

- Next.js App Router, TypeScript, `output: 'export'`. (Owner)
- Languages: vi, en, ja, zh. (Owner)
- URL per language: `/vi/`, `/en/`, `/ja/`, `/zh/`, blog under `/<lang>/blog/` and `/<lang>/blog/<slug>/`.
  (Proposed)
- `/` is a static page that sends the visitor to the language matching the browser (`navigator.languages`), and
  to `/vi/` otherwise. It also shows plain links to the four languages, so it works without JS. (Proposed)
- Chinese means Simplified Chinese (`zh-Hans`). Traditional can be added later as its own locale. (Proposed)
- Blog posts are Markdown files with front matter, one folder per language (`content/blog/<lang>/<slug>.md`). A
  post may exist in only some languages. The blog index of a language lists only that language's posts. (Proposed)
- Text lives in one dictionary file per language with a shared TypeScript type, so a missing key fails the build.
  No i18n library is needed. (Proposed)
- Every page has `hreflang` alternates, a canonical URL, Open Graph tags, and an entry in `sitemap.xml`. `robots.txt`
  is included. (Proposed)
- App Store link: `https://apps.apple.com/app/id6838819091` (App Store id of "Hungi AI: Trợ lý học ngôn ngữ").
  Google Play shows "coming soon" until the production track opens. (Proposed)
- Look: the app's own palette and mascot (Hungi, the Phú Quốc dog), from `brand/design-system/tokens.json`. The
  drawn scenes already made for the xdev.asia Hungi page (`xdev-asia/site/public/assets/hungi/page/*.webp`) are
  reused. (Proposed)
- Copy starts from the xdev.asia Hungi page (en, vi) and the App Store description (vi). Japanese and Chinese
  text is translated from those. The site marks it for review by a native speaker before launch. (Proposed)
- Footer links to the legal pages on this site. vi and en have their own text; ja and zh show the English text
  under a one-line note (support has short ja and zh text). (Proposed)
- Repo name `Hungi-AI/website`, MIT for code. Images and brand assets are all rights reserved. (Proposed)
- Deploys: every push to `main` deploys to production; every PR gets a preview URL (Cloudflare Pages Git
  integration). (Proposed)

## Left to the builder

- Markdown pipeline: the libraries that parse front matter and render Markdown.
- Component structure, CSS approach (no private packages), and image sizes and formats for the static export.
- How the build checks the four dictionaries, the sitemap, and the links.

## Open: needs the owner

- Which learning languages the page advertises. The App Store text (1.0.2) says English is available now, while
  the repo also has Japanese and Chinese courses. The page must match what the store build offers.
