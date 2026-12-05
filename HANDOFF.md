## 2026-12-05 night: /builds catalogue (D-033, D-034, SID-20261205-BUILDSCAT), LIVE: commit 9762c35

**5 Dec 2026, /speaking (D-035):** deployed in commit 5087e7e and checked live. "Where I've spoken" and the photos open the dark section; "Things I talk about" follows with five title-and-description topic cards (3 + 2 grid, `.topic-cards`, `.topics-head` in `style.css`). `/speaker-kit/` "Talks" block now "Things I talk about" with the same five topics: LOCAL ONLY, not committed, deploy on "Deploy" (commit `speaker-kit/index.html` only).

**Next task (fresh session):** rewrite the /community "Where it started: Karachi" block (Digital Marketing Study Circle) on Ejaz's request: add numbers, and make it more about marketing, careers, supporting and guiding others, sharing ideas and helping each other out. Only sourced numbers (red line): "Twenty-three sessions, the latest in November 2025" is already on the page; ask Ejaz for any others (attendees, years, cities) before adding them. Copy passes the humanizer; deploy only on "Deploy".
- Deployed on Ejaz's "Deploy" and checked live: `builds/index.html` is now an 18-card catalogue (D-034 added the commerce dashboard, image build-commerce-dashboard.webp) with filter tabs All / Projects / Automations / AI software (buttons with aria-pressed, tabs hidden without JS so every card shows). Styles in `assets/css/style.css` ("Builds catalogue" block), script in `assets/js/site.js` section 6. New images `assets/images/site/build-{scammap,coordination-wizard,meta-ads-desk,contentradar,polifortech,meta-mcp,lead-sync,meta-shopify,klaviyo,crm-dashboard,weekly-update}.webp` (diagram source `variations/builds-catalogue_2026-12-05/diagrams.html`, previews in its `preview/`).
- Meta ads research desk, ContentRadar and PoliForTech are password-gated login pages, so their cards use drawn diagrams and have no link (marked "Private app"). Client cards name the industry only, no links.
- On "Deploy": `git -c core.autocrlf=input add builds/index.html assets/css/style.css assets/js/site.js assets/images/site/build-*.webp` (includes the two D-032 images still staged), commit, push main, check /builds live. Tracking-map rows added (untracked).

## 2026-12-05 evening: /builds cards (SID-20261205-BUILDSPROP)
- Live: Lu.ma card with pipeline image and GitHub link (fc6b27d, D-031).
- Staged, NOT committed or deployed: `builds/index.html` (CampaignSQL Lab and The London Stack cards, new order, lead and meta), `assets/images/site/build-campaignsql-lab.webp`, `build-london-stack.webp` (D-032). Deploy on Ejaz's "Deploy": commit only those three files with `git -c core.autocrlf=input add`, push main, check /builds live.
- `tracking-map_2026-12-03.md` has rows campaignsql_lab, london_stack (untracked on purpose).
- NEXT (D-033, approved): rebuild /builds as a catalogue with filter tabs All / Projects / Automations / AI software. See D-033 in ../datawithejaz/DECISIONS.md for the full list and rules. Build on the staged 6-card page, preview, wait for Deploy.
- Superseded: Part 3 of `../datawithejaz/personal-brand/audits/builds-proposal_2026-12-05.md` (Meta ads research desk, ScamMap, Zymix wizard).

# Update 5 December 2026 (measurement copy, D-030, LIVE: commit 15134e3)

Deployed on Ejaz's "Deploy" and checked live (all five public pages 200 with the new footer): `index.html` (title, og:title, description, og:description, tag strip, hero "Measurement by day", first role chip "Measurement", intro, section 03 eyebrow and heading "The day job: measuring advertising", tiles reordered to Measurement / Reporting and analysis / Channels) and the footer one-liner on all six pages ("..., focused on measurement and analytics."). Checked on the local server at desktop and 375 px: no sideways scroll, no console errors. To ship on "Deploy": `git -c core.autocrlf=input add index.html speaking/index.html community/index.html work/index.html builds/index.html speaker-kit/index.html`, commit, push `main`. Still open: audit items 7 to 9 (/work, /speaking, /builds copy) once Ejaz lists the analytics tools he uses; speaker-kit bio; fade-in and phone header.

# Update 5 December 2026 (speaker kit button, LIVE: commit bb98b3c)

`assets/css/style.css`: `.kit-links a` and `.kit-block a` now skip `.btn`, so the headshot download button keeps its white text. Deployed on Ejaz's "Deploy", live stylesheet checked.

# Update 5 December 2026 (audit CSS fixes, LIVE: commit 4610188)

`assets/css/style.css` (deployed on Ejaz's "Deploy", checked live): ink focus ring inside coral blocks (`.wwm-inner`, `.act-1`, `.t3`, `.rb-pink`, `.c-c`); solid `.nav` background; current-page underline `--coral-deep`; `padding-block: 4px` on `.foot a`, `.more a`, `.foot-link a` and `.cookie-btn` (tap targets now 29 px). Checked on the local server at 375 and desktop: no sideways scroll, no console errors. To ship on "Deploy": `git -c core.autocrlf=input add assets/css/style.css`, commit, push `main`. Audit: `datawithejaz/personal-brand/audits/website-audit_2026-12-05.md` (fade-in, phone header and copy changes still open).

# Update 5 December 2026

Latest commit 327094f on `main`, pushed. Changes: homepage "Next" status strip removed (the `data-until` script in `site.js` is now unused); `/speaking/` has a six-photo gallery (`.stage-grid`); homepage "Rooms I help run" has four cards with Alpic Agent Connect (Volunteer, Fresha office, London, Dec 2026) first and a photo on the Cafe Compute card; `/community/` has a full-width Alpic card. New images in `assets/images/site/`; the LinkedIn-sourced ones are 800 px, swap for originals if Ejaz supplies them. Session record: datawithejaz SID-20261205-SITEPHOTOS.

# Handoff (3 December 2026, build session)

State: v9 "Signal billed" (D-026, amended by D-028) is LIVE on datawithejaz.com since 3 December 2026. Latest commit 22c10bf on `main` (banner restyle; before it 900c84a, tracking and consent; before it 1f9ac1e, G1 and G2; v9 went live as c162852, fast-forward from `redesign-2026-11`). GitHub Pages builds from `main` root. The repo is public, so only site files were committed: `AGENTS.md`, `CLAUDE.md`, `DECISIONS.md`, `LESSONS.md`, `SESSION_LOG.md`, `HANDOFF.md`, the spec, `variations/`, `assets/css/site.css`, the Bricolage fonts and the loose screenshot stay untracked on purpose. The 29 CRLF-only modified files were left uncommitted.

Built:
- Pages: `index.html`, `speaking/`, `community/`, `work/`, `builds/`, `speaker-kit/` (noindex, nofollow; not in nav, sitemap or robots.txt).
- Shared: `assets/css/style.css` (v9 plus multi-page components), `assets/js/site.js` (reveal, status strip auto-hide via `data-until`, Web3Forms fetch submit, copy buttons), `assets/js/js-flag.js` (head, CSP-safe), `assets/js/gtag.js` (consent banner plus GA4 loader; GA records only on datawithejaz.com).
- Images: `assets/images/site/` (webp, 1200 px max; build screenshots captured from the live sites 3 Dec). Speaker kit headshot: `assets/speaker-kit/ejaz-ahmed-headshot.jpg` (800 px LinkedIn copy until the original arrives).
- Redirects (meta refresh, noindex): `about.html` and `work.html` -> /work/, `community.html` -> /community/. `/blog`, `404.html`, `main.css`, `main.js` untouched.
- `sitemap.xml`: the five public pages only. CSP meta on every page now allows Web3Forms (connect-src, form-action) and the GA4 regional endpoints.

Open:
1. Original high-resolution headshot: Ejaz to send by Google Drive. Speaker kit uses the 800 px copy until then.
2. D-028 remainder: the /work "Analysis" block and the "See my analysis work" button, once the `marketing-sql-casebook` repo has its first case.

3. Tracking and cookie consent (D-029): LIVE since 3 Dec (commit 900c84a, on Ejaz's "Deploy"). Live check: all six pages 200 with the new build; banner shows; no Google request before Accept; after Accept the tag loads and a `page_view` reaches GA4; a second collect request fired after two tracked clicks (event names sit in the POST body, so confirm `key_link_click` in GA4 Realtime). Still open: (a) Ejaz registers the custom dimensions and the `invite_form_sent` key event in GA4; (b) invite event not tested (needs a real invite); (c) returning visitors keep their old `_ga` cookies until they choose: a small `gtag.js` change could clear them on load when consent is not granted, not built.
   - Banner restyle LIVE (commit 22c10bf, on Ejaz's "Deploy", 3 Dec): full-width white bottom bar, text left, Decline and Accept right (stacked under 520 px); copy "This site uses cookies for measurement and to improve the website."
   - Consent: `assets/js/gtag.js` now holds the consent banner and the GA4 loader. The Google tag is no longer in the HTML; it is injected only after Accept. Choice in localStorage `dwe-consent` (`granted` / `denied`). Every footer has a "Cookie settings" button (`[data-cookie-settings]`, `.cookie-btn`) that reopens the banner. Banner styles `.cc`, `.cc-row`, `.cc-btn` at the end of `style.css`. Speaker kit now loads `gtag.js` too (it had no GA before).
   - Events: one GA4 event `key_link_click` (`link_name`, `link_position`, `link_url`) from `data-track` and `data-track-pos` attributes, one listener in `site.js` section 5, sent through `window.dweTrack` (no-op without consent). Invite form success sends `link_name=invite_form_sent`.
   - UTMs: only on aimarketingfoundry.com and the three builds (`utm_source=datawithejaz.com&utm_medium=referral&utm_campaign=<placement>&utm_content=<page or build>`).
   - Clarity: skipped on Ejaz's answer (3 Dec). No loader, CSP unchanged.
   - Full list, GA4 setup steps and bio UTM links: `tracking-map_2026-12-03.md` (untracked, internal).
   - Checked locally at 375 and desktop: banner shows on first visit, no Google request before Accept, tag loads after Accept, Decline persists across pages, clicks push the expected events to `dataLayer`, no sideways scroll, no CSP errors. NOT checked: a real hit in GA4 Realtime (GA is off away from the live host) and the invite event (needs a real invite).
   - To ship on "Deploy": `git -c core.autocrlf=input add index.html speaking/index.html community/index.html work/index.html builds/index.html speaker-kit/index.html assets/js/gtag.js assets/js/site.js assets/css/style.css`, commit, push `main`. Then on the live site: banner shows, Accept, click a footer link, see `key_link_click` in GA4 Realtime.
   - After deploy, Ejaz: register the three custom dimensions and the `invite_form_sent` key event in GA4 (steps in the tracking map). london-3d and mind-the-map have no analytics, so UTMs do nothing there yet.

Audit gaps G1 to G3: approved by Ejaz 3 Dec. G1 and G2 are LIVE (commit 1f9ac1e, deployed on Ejaz's "Deploy website", all six live pages checked). G3 is edited locally, NOT committed or deployed: it needs a browser check and Ejaz's "Deploy".
- G1 (live): one-liner "B2B advertising analyst in London. I build with AI and speak about what ad data can and can't tell you." in every footer, the home title, og:title, descriptions and hero intro. Spec updated.
- G2 (live): footers and JSON-LD `sameAs` now also link YouTube, GitHub, Luma and X. Checked in the local preview at 375 and desktop: seven links, no sideways scroll, no console errors.
- G3 map and game (`datawithejaz/london-in-3d/london-3d`, uncommitted on `master`): "Built by Ejaz Ahmed" link to datawithejaz.com in `index.html` footer and on the game title screen (`.ttl-by` in `src/game/hud.js` and `keyart.css`). `npm run build` passes. The game title screen has NOT been looked at in a browser: check it at phone and desktop size before deploying.
- G3 museum (`datawithejaz/museum-of-ai-hype/site_v4`, copy of site_v3): the About sheet's "By Ejaz Ahmed" now links to datawithejaz.com. Not opened in a browser, not deployed.
- To ship any later change in this repo: `git -c core.autocrlf=input add` the changed site files, commit, push `main`. Site files only (public repo).
- Still open from the audit: G4 signature talk (A-09); later items CampaignSQL Lab on /builds (A-14), event recap pages (A-22), Sessionize link (A-11).

Done 3 Dec: invite form verified end to end (test invite from the live site reached Ejaz's inbox), talk takeaways confirmed as written, Web3Forms key (in `speaking/index.html`), Crafted title and line, reply within two working days, "In person and online", no photographer credit, DSF recording linked from the DSF row on /speaking (youtube.com/watch?v=J9lyEseSscw, public, `.slot-watch` in `style.css`).

Later: `_headers` still has the old CSP (`form-action 'none'`). Unused on GitHub Pages; update it if the site ever moves to Netlify or Cloudflare.

Review of the earlier uncommitted changes: 29 of the 30 modified tracked files differ only by CRLF line endings; the one real change was the 23 Nov `index.html` preview, now replaced by the v9 home. Old `site.css` (23 Nov preview) and `main.css` remain on disk, unused by the new pages.

Old Playwright tests in `tests/` target the old pages and will fail; rewrite or retire them.
