# CLAUDE.md — diegorosales.ar

Context and working rules for Claude when working on this repository (Claude Project: **Personal Web**).

## Who and what

- **Owner:** Prof. Dr. Héctor Diego Rosales ("Diego"; publishes as *H. D. Rosales* / *H. Diego Rosales*). Researcher at CONICET (IFLySiB) and Professor at the Facultad de Ingeniería, UNLP, La Plata, Argentina. Theoretical condensed matter physics: magnetic skyrmions, spin liquids, frustrated magnetism, Monte Carlo simulations.
- **Contact on site:** rosales [at] fisica.unlp.edu.ar — **never write the address in plain text anywhere in the repo** (it is public). On the site it is stored base64-encoded in `data-e` / `data-mail` / `data-copymail` attributes and decoded by `common.js` only on click; shown on screen as "rosales [at] fisica.unlp.edu.ar". An "Email" chip in PROFILES links to `./#contact`; every footer has a Contact link.
- **This repo** is his personal academic website, replacing the old one at https://diegorosalesphys.wordpress.com/.
- **Talk to Diego in Spanish (rioplatense, "vos")**, short and step by step. He often works from his phone and sends screenshots; when he must click something, say exactly which button. The **site content is in English** (international audience) unless he asks otherwise.

## Hosting and domain (all set up Dec 2026)

| Piece | Where | Notes |
|---|---|---|
| Code | GitHub `hdrosales/hdrosales.github.io`, branch `main` | GitHub Pages, deploy from branch `main` / root |
| Domain | `diegorosales.ar`, registered at **NIC Argentina** (nic.ar, Diego's Clave Fiscal) | Annual renewal at nic.ar — remind him it must be renewed each year |
| DNS | **Cloudflare** (free plan), nameservers `dee.ns.cloudflare.com`, `phil.ns.cloudflare.com` delegated in NIC.ar | 4 A records `@` → 185.199.108.153 / .109 / .110 / .111 and CNAME `www` → `hdrosales.github.io`. **All must stay "DNS only" (grey cloud)**, never proxied, or GitHub's HTTPS certificate breaks |
| Custom domain file | `CNAME` contains `diegorosales.ar` | Do not delete or edit |
| Google Search Console | Domain property `diegorosales.ar`, verified 2026-12-05 via Cloudflare (Google added a TXT `google-site-verification=…` record) | **Never delete that TXT record** or verification is lost |
| Push access | Claude GitHub App installed on the `hdrosales` account | Claude can clone and push directly to `main` |

The old WordPress site **must not be deleted**: the published-version PDFs are hosted there and linked from `data/extra.json`. Plan: put a "moved to diegorosales.ar" banner on it (free; the automatic WordPress.com redirect is a paid upgrade).

## Repository layout

```
index.html              Home: hero (animated spins + portrait photo on the right; on mobile the photo sits above the name), about (text + affiliations), research cards, latest 5 papers + stats, teaching, opportunities, contact
publications.html       All papers: filters in a sticky left sidebar (≥1100 px; not sticky below, topic chips scroll sideways), search, topic chips, per-year bar chart, sort, "only with PDF", BibTeX copy (single and whole list)
simulations.html        Three live simulations (inline JS): (1) #mc heat-bath + over-relaxation Monte Carlo of a 2D chiral magnet
                        (64×64, Bloch DMI, J=1), topological charge Q; (2) #racetrack LLG + Zhang–Li STT (u, α, β) on a 120×36 strip
                        (periodic in x, open in y; D=0.5, B=0.2, Heun dt=0.04), skyrmion Hall angle, impurity = extra field ΔB on a
                        disk (click to place). Presets tuned and verified: β=α straight; β=0.1<α=0.3, u=0.1 deflects then glides at
                        the edge; repulsive defect scatters; attractive (ΔB=−0.35, u=0.05) pins; u=0.2, β=0 annihilates at the edge; "Skyrmion fountain" (found by Diego: u=0.205, α=0.21,
                        β=0.1, ΔB=−0.3 at (50,22)) — pinned reversed domain pinches off skyrmions continuously (cf. Everschor-Sitte
                        et al., NJP 19, 092001 (2017)). With several skyrmions (|Q|>1) velocity/Hall readouts show "—" and Q shows the count.
                        On screens < 600 px the racetrack shows a 60-column window that follows the skyrmion.
                        (3) #kagome classical Heisenberg AF on kagome (L=30, 2700 spins, J1=1, optional J2), heat-bath + 3 over-
                        relaxation passes, S(q) from per-sublattice DFTs in extended zones, C6v-symmetrised, magma map, BZ hexagon;
                        "T→0 theory" button = flat-band S(q) ∝ |Σ_s f_s|². Presets: paramagnet T=1; spin liquid T=0.003 (pinch points);
                        J2=−0.1 → q=0 Bragg peaks; J2=+0.1 → √3×√3 peaks (verified: E/N≈−0.997 at T=0.003, sum rule ⟨S(q)⟩=1).
phases.html             "A periodic table of phases": log temperature slider 1–6000 K, each element coloured solid/liquid/gas at 1 atm
                        (He liquid to 0 K; C and As sublime; Z≥100 unknown; outlined = above melting, boiling not tabulated). Data inline,
                        CRC Handbook 97th ed. via the mendeleev package (cross-checked with pymatgen). Linked from simulations.html (chip) and sitemap.
code.html               Code: cards for the GitHub repos (ising-2d-monte-carlo, skyrmion-monte-carlo, kagome-spin-liquid) and the
                        physics-1-python notebooks with "Open in Colab" links (list in the page's inline JS). Update by hand when repos change.
cv.html                 CV summary (English) loaded from data/cv_en.html + data/cv.json, and a PDF download (assets/cv/CV_Rosales_EN.pdf).
                        These 3 files are GENERATED in the private repo hdrosales/cv and pushed here by its Action (secret WEB_TOKEN). Don't edit them here.
teaching.html           Teaching: Física I lecture notes (PDF list per module, 'soon' when no PDF yet), click-to-load YouTube videos
                        (youtube-nocookie, thumbnail first), other courses. Content comes from data/teaching.json
data/teaching.json      Hand-kept: lectures {n,title,pdf?} per module and videos {yt,list?,title,note}. Theory PDFs should go in
                        assets/teaching/ (Diego's own notes); the first 5 still point to WordPress uploads
assets/img/diego-{400,800}.{jpg,webp}  Diego's portrait (4:5 crop), also used as og:image and schema.org image
assets/style.css        Shared design (dark theme, tokens in :root)
assets/common.js        Shared JS: playGate() (simulations start paused behind a "Run simulation" overlay; presets/Run also start
                        them; each sim also pauses when its canvas is off-screen), PROFILES list (profile links), nav, reveal-on-scroll, toast/copy, spinColor, spinField (hero),
                        publication rendering (pubHTML, authorsHTML, bibtex, tex clean-up), bindPubList
data/publications.json  GENERATED — never edit by hand
data/extra.json         Hand-kept: journal refs, DOIs, PDF links, papers not on arXiv ("manual:..." keys), "exclude" list
scripts/update_publications.py   Rebuilds publications.json from the arXiv API + extra.json
.github/workflows/update-publications.yml   Runs the script every Monday 09:17 UTC (+ manual "Run workflow")
404.html                Not-found page (noindex). Its inline script maps old WordPress permalinks (arriving via the WordPress.com
                        Site Redirect, which keeps paths) to new pages: /publications-2, /20xx/… posts → publications.html;
                        /teaching… and /additional_things… → teaching.html; /opportunities, /contact, /research → home anchors.
                        When Diego sends the old PDFs, put them at the SAME paths (wp-content/uploads/YYYY/MM/file.pdf) so old links keep working.
sitemap.xml, robots.txt  SEO; update sitemap when adding pages
Analytics               Cloudflare Web Analytics (free, no cookies), manual JS-snippet mode (DNS stays grey cloud). The beacon
                        <script … data-cf-beacon token 63f3…> sits before </body> in EVERY page — copy it into any new page.
                        Diego views visits/countries in dash.cloudflare.com → Observability → Analytics → Web analytics.
README.md               Short human guide
```

No build step, no framework: plain HTML/CSS/JS served as-is. Fonts from `cdn.jsdelivr.net/npm/@fontsource/...` (Fraunces, Inter, JetBrains Mono). Each page links `assets/style.css` and `assets/common.js`; page-specific CSS/JS stays inline in that page.

## Publications pipeline

- arXiv queries: `au:Rosales_H AND cat:cond-mat*` and `au:Rosales_H AND cat:physics*`, kept only if an author matches `H. D. Rosales | H. Diego Rosales | Héctor Diego Rosales | Diego Rosales`. `1803.10989` (another Rosales) is excluded.
- The script never overwrites good data if arXiv fails or returns < 10 papers.
- Topic tags are assigned by keyword regexes (`TAGS` in the script): Skyrmions, Spin liquids, Frustrated magnetism, Topology & transport, Low-dimensional systems, Magnetoelastic & phonons, Statistical physics. (No "Machine learning" tag: Diego asked not to present ML as a research line.) The home-page research cards link to `publications.html?tag=...` — keep tag names in sync.
- To add a journal ref/DOI/PDF: edit `data/extra.json` (key = arXiv id) then run the script (`python3 scripts/update_publications.py`) and commit the regenerated JSON.
- As of 2026-12-05: 45 papers (2007–2026), 40 from arXiv + 5 manual.
- Copyright: arXiv versions are always fine to link. Some publishers (e.g. Nature) do not allow the final published PDF on personal sites — flag this before adding new published PDFs.

## Design conventions

- **Two themes** (light/dark). Default follows the visitor's system setting; the ☾/☀︎ button in the nav (injected by `common.js`) overrides it and is saved in `localStorage.theme`. A tiny inline script in each page's `<head>` sets `data-theme` on `<html>` before paint — copy it into any new page. Light values live in `:root[data-theme=light]` in `style.css`; never hard-code colours, use the tokens (`--bg`, `--bg-rgb`, `--card`, `--deep`, `--line`, `--line2`, `--jr`, `--accent-h`, `--opp1/2`…). Canvases get colours from `spinColor()`, which switches palette with `isLight()`; a `themechange` event is dispatched on toggle.
- Dark tokens: `--bg #0b0d14`, `--card #151927`, `--line #232a3d`, `--text #e8ebf3`, `--muted #9aa3b8`, `--accent #7cc4ff` (spin up / blue), `--accent2 #ff8fa3` (spin down / pink), `--gold #ffd27a`.
- Spin colour map everywhere: blue (Sz=+1) → white (in-plane) → pink (Sz=−1) via `spinColor()`.
- Serif display headings (Fraunces), Inter body, mono labels. Reveal-on-scroll with `.rv` (+ `.d1…d4` delays); call `revealAll(container)` after injecting HTML.
- Must work at 390 px wide with no horizontal scroll; respect `prefers-reduced-motion`; buttons ≥ 40–44 px tall.
- Methods Diego uses (Research → Toolbox on the home page): Monte Carlo, Wang–Landau, LLG spin dynamics, energy minimization, exact diagonalization, linear spin-wave theory, Schwinger bosons, mean-field theory, itinerant-electron/tight-binding models. **Not** machine learning.
- Never invent achievements, citations, metrics or testimonials. Stats on the home page are computed from publications.json.

## How to test before pushing

```
cd repo && python3 -m http.server 8765
# then Playwright (installed in the workspace): load each page at 1366×860 and 390×844,
# check no page errors, document.documentElement.scrollWidth equals viewport width,
# take screenshots and look at them.
```
`fetch('data/publications.json')` needs http(s); it fails from file://.

Commit with a clear message and push to `main`; GitHub Pages redeploys in 1–2 minutes.

## Status and backlog

Done:
- Hero redesign: smaller name, portrait moved into the hero; publications filters moved to a sidebar (2026-12-07). Pre-change state saved in branch `backup-2026-12-07` (tags can't be pushed from the workspace: proxy 403).
- Light/dark theme toggle (Dec 2026).
- Portrait photo in the About section (Dec 2026).
- Kagome pinch-point / structure-factor block on simulations.html (Dec 2026).
- Skyrmion racetrack dynamics (LLG + spin-transfer torque, Hall effect, impurity scattering/pinning) on simulations.html (Dec 2026).
- Google Scholar (user=PQCpApUAAAAJ), ORCID (0000-0002-4635-0255) and ResearchGate (profile/H-Diego-Rosales, Dec 2026) in PROFILES and in the schema.org sameAs.
- New design, publications page with search/filters/BibTeX, weekly arXiv auto-update, skyrmion simulator, SEO basics, domain + DNS.

Next (agreed with Diego):
1. HTTPS: GitHub certificate issued 2026-12-05 (after Remove/re-add of the custom domain un-stuck the DNS check). Diego must tick **Enforce HTTPS** in Settings → Pages once enabled. Search Console: sitemap submitted 2026-12-05 (Success, 3 pages). Indexing of the home page requested 2026-12-05 (priority queue).
2. Ask Diego to update the website link in his GitHub profile, Google Scholar, ORCID, IFLySiB/CONICET/UNLP pages; banner on the old WordPress pointing to the new site.
3. **Code** section: code.html done (2026-12-07), static cards for the 4 physics repos (figures in assets/img/code/*.webp) + Colab links for the 5 Física I notebooks; "Code" added to every nav/footer and sitemap. Pending: Fortran 90 and "Herramientas computacionales" material when Diego sends it.
4. Possible simulator extras discussed: triangular/kagome lattice with J1–J2–J3 (frustration-stabilised skyrmions), Bloch↔Néel switch and anisotropy K, larger lattices in a Web Worker.
5. **Simulation gallery** (videos/GIFs from his research — he will provide files; prefer MP4/WebM over GIF for size).
6. **Teaching**: teaching.html done (Dec 2026) with the 2021 lecture list + videos from WordPress. Pending: Diego uploads all his theory PDFs → copy to assets/teaching/ and fill "pdf" in data/teaching.json (WP PDFs can't be downloaded from the workspace: proxy blocks wordpress.com). The WP video AievkPl7EMs is private (left out). 2020 slides were in a Google Drive folder and 2020 recorded lectures on YouTube (youtu.be/oN9FxRC31HE) — ask Diego if he wants them listed.
7. Optional ES/EN language toggle.
11. **Materials database** (agreed 2026-12-17): curated database of frustrated magnets / spin liquids / skyrmion hosts, every value with a DOI,
    data as files in a public GitHub repo, filterable page on the site, later a Zenodo DOI. Step 1: agree the schema with Diego, pilot with ~10 materials.
10. **CVs** (2026-12-08): private repo hdrosales/cv generates CV_Rosales_{largo_ES,corto_ES,short_EN}.pdf from YAML data + this site's publications.json (GitHub Action, weekly + on push). cv.html published 2026-12-08; the "CV" chip in PROFILES now points to cv.html. Auto-sync WORKS (WEB_TOKEN secret added 2026-12-08: fine-grained PAT, Contents R/W on this repo). If it expires, the publish step fails and Diego must create a new token.
9. **GitHub profile clean-up** (2026-12-07): Diego changes photo/bio/pins himself. Claude prepared 5 repos (committed locally in the workspace at /home/claude/repos/<name>, MIT license, English): `hdrosales` (profile README), `ising-2d-monte-carlo`, `skyrmion-monte-carlo` (heat-bath + annealing, Bloch DMI, D=0.5, L=54, |Q|≈15 at B≈0.1), `kagome-spin-liquid` (heat-bath + over-relaxation, S(q) + flat-band theory), `physics-1-python` (5 executed notebooks with Colab badges). All 5 pushed to GitHub 2026-12-07 (local copies in /home/claude/repos/<name>). Diego still pins the 4 physics repos himself.
8. **Lecture redesign** (Dec 2026): Diego's Física I lectures (Google Drive folder 1I6xJghiRQcJnGcsc8d5PpMs5BNwlw7G_) rebuilt as **Claude Slides decks** (not Beamer), original SVG figures, MathJax equations; palette ink #16213A, paper #FAF7F0/#F0EADD, red #C8423A, blue #2F6DB5; Fraunces + Inter. **All done** (2026-12-07): Módulo I clases 1–10 and Módulo II clases 1, 2, 3+4, 5, 6, 7, 8, 9, 10+11. Links in the workspace notes (clases/PROGRESS.md) and in Diego's claude.ai artifacts list. Skipped M2 C8 original example 41 (broken figure, inconsistent data). Next: Diego reviews, downloads PDFs → assets/teaching/ and data/teaching.json.
