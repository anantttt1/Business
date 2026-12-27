# Rules for anyone (or any AI tool) editing this repo

This site deploys to Vercel from `main`. A failed build never replaces the live site,
but nothing new gets published either. These rules keep builds green.

1. **Build before you push.** `npm install && npm run build` must pass. CI runs the same
   thing on every push and pull request.
2. **Never pin Node to one major** in `package.json`. Keep `"engines": { "node": ">=22" }`.
   Vercel disables old majors (Node 20 was disabled on 2026-10-01) and then every deploy fails.
   `scripts/check-repo.mjs` enforces this.
3. **Keep the security headers in `vercel.json` strict**: no `unsafe-inline` / `unsafe-eval`
   in `script-src`, keep `frame-ancestors`, `img-src 'self'`, `form-action 'none'`. Put images in
   `public/` and reference them as `/path`; do not add external image hosts or inline scripts/styles.
   The site is static now (`index.html` + `public/ap-app.js` + `public/ap-styles.css`). The CSP silently ignores
   inline `<script>`, `<style>`, `style=""` and `onclick=`/`onerror=`, so the page still builds but looks broken
   live. Use CSS classes and `addEventListener` in the files above; `scripts/check-repo.mjs` fails the build on any inline code.
4. **No third-party requests.** Fonts live in `public/fonts/`, images in `public/`. Do not add Google
   Fonts, CDNs, analytics or externally hosted images (temporary hosts like catbox expire and the CSP blocks
   them). Every `target="_blank"` link needs `rel="noopener noreferrer"`. GitHub Actions in `.github/workflows`
   must be pinned to a full commit SHA. `scripts/check-repo.mjs` enforces all of this.
5. **Commit `package-lock.json`** together with any dependency change. Do not delete it.
6. **Contact details live in two places.** The WhatsApp number (919286034026), Google Form link and email
   appear in `index.html` and in the `WA` constant of `public/ap-app.js`. Change both together. The `src/`
   folder and `vite.config.ts` are the old React version and are not deployed. `public/terms.html` and
   `public/privacy.html` are static text, so update them by hand when policies change.
7. **Do not undo other people's changes.** `git fetch` and rebase/merge before pushing.
8. **Enquiry popup.** The popup lives in `public/enquiry.js` + `public/enquiry.css`; any element with `data-enquiry`
   opens it (its `href` stays as the fallback). It only takes the buttons over after `GET /api/enquiry` answers
   `{ready:true}`; until a backend is configured the buttons behave as before. Answers go to `POST /api/enquiry`
   (`api/enquiry.js`), which answers `ok:true` only after the backend confirms the save. Backends
   (`api/_lib/enquiry-form.js`): **sheet** (active when the Vercel env vars `ENQUIRY_SCRIPT_URL` and
   `ENQUIRY_SCRIPT_SECRET` are set; Google Apps Script in the Google Sheet, `integrations/google-sheet/`, setup in its
   README) and **form** (dormant: posts to the existing Google Form's `formResponse`; the form currently requires Google
   sign-in, so no website can submit to it). Never guess Google Form entry ids and never put the secret in the repo.
9. **Click sound.** `public/click-sound.js` + `public/click-sound.css` give every public page a soft "thak" on clickable
   things (links, buttons, cards, switches; not plain text) and a sound on/off button at the bottom-left. The sound is
   synthesised with Web Audio, so there is no audio file and the CSP stays strict. A new HTML page needs the stylesheet
   link in `<head>` and `<script src="/click-sound.js"></script>` before `</body>` (the homepage gets both from
   `public/ap-restore-1.js` / `ap-restore-2.js`). The admin page and the `privacy.html` redirect stub do not load it.
10. **Privacy guard.** `public/privacy-guard.js` blocks the right-click menu (mouse / trackpad) and the Inspect / View-source
    shortcuts (F12, Ctrl/Cmd+Shift+I/J/C/K, Ctrl+U, Cmd+Option+I/J/C/U) on every public page and the admin page. It is only a
    deterrent: the browser menu or `view-source:` still works, because anything a site sends can be read. So never put
    secrets (API keys, admin secret, the Apps Script secret) in `public/`, `index.html` or any client code. New HTML pages
    need `<script src="/privacy-guard.js"></script>` before `</body>`.
11. **Speed.** `scripts/build-static.mjs` runs `public/ap-restore-1.js` + `ap-restore-2.js` at build time and saves the finished
    homepage as `dist/index.html` (no `document.write` in the browser), so keep editing the homepage in those two files; the
    root `index.html` is only the fallback. Keep photos small: service cards are shown at about 345x215, so save them as
    800x500 JPEG, ideally under 100 KB (a 1.5 MB photo used to be 70% of the page weight). Fonts in `public/fonts/` are cached
    for a year in `vercel.json`, so rename a font file if you ever change it. The welcome splash shows once per browser tab
    session (`ap-splash-seen` in sessionStorage; see `public/ap-init.js` and `ap-app.js`) and closes by itself after 1.4 s
    (tap to skip); team photos are 520x520.
12. **Resume Builder "Target job".** `/resume-builder/` asks for company, position and level (all optional) and then adjusts the
    skill-box names and one-click skill suggestions, the section order, a starter project / internship template, tips and a
    summary draft. A pasted job description gets a keyword match report, and versions can be saved per company. Everything
    runs in the browser (nothing is sent anywhere). The data is in `public/resume-builder/roles.js` (`window.RB_DATA`: companies,
    company types, 12 roles + "Other"); change a role or company there, no other code needs to change. Logic is in
    `public/resume-builder/app.js`, styles in the last block of `resume.css`. With no company/role chosen the resume HTML must stay
    exactly the same as before (the plain "Adam Deo" sample). While the form is empty the preview shows a made-up sample for the
    chosen position (`sample` per role in `roles.js`, built by `demoForRole` in `app.js`) with that position's layout, labels
    and look; a position without a `sample` (Other) keeps the plain sample. A new position needs a `sample` that fits one page. Saved data: `ap-rb-v5` (the resume, plus new
    keys `target` and `summary`; old saves still load) and `ap-rb-v5-versions` (max 20). Templates contain `___` blanks and PDF
    download is blocked until they are replaced. Never claim company-specific hiring secrets in tips; they are generic by company
    type. When you change a file, bump its `?v=` in `index.html`.
    **Resume looks:** five looks (standard, modern, formal, design, business) change font, header and heading style. They are
    picked from company type + position family (`autoStyle` in `app.js`) and the user can override them ("Resume look").
    CSS is the last block of `resume.css` (`.rbs-*`), the list is `styles` in `roles.js`. Keep every look one column, plain text,
    no background colours (they do not print) and standard headings, so ATS software can read it. No look is applied when no
    company type / position is chosen. Fonts `public/fonts/resume-sans-*.woff` (Carlito,
    renamed "Resume Sans", OFL) and `resume-serif-*.woff` (Caladea, renamed "Resume Serif", Apache-2.0) are subsets; keep their
    licence files. TCS, Wipro etc. do not publish a resume template, so never label a look as a company's official format.
    **Rollback:** the site before this feature is kept as the branch `backup-before-resume-tailoring-2026-12-25`. Undo with
    `git revert <feature commit>` (then push), or `git push origin backup-before-resume-tailoring-2026-12-25:main --force-with-lease`
    only if the owner agrees, or in the Vercel dashboard open the previous deployment and choose "Instant Rollback".
