# diegorosales.ar

Personal academic website of H. Diego Rosales (CONICET · IFLySiB · UNLP), served by GitHub Pages at https://diegorosales.ar.

## How it is organised

| File | What it is |
|---|---|
| `index.html` | Home page |
| `publications.html` | Searchable list of all papers (reads `data/publications.json`) |
| `simulations.html` | Interactive skyrmion Monte Carlo simulation |
| `assets/style.css`, `assets/common.js` | Shared look and behaviour. **Profile links (Google Scholar, ORCID…) are set at the top of `common.js`.** |
| `data/publications.json` | Generated paper list — do not edit by hand |
| `data/extra.json` | Hand-kept data: journal refs, DOIs, PDF links, papers not on arXiv, ids to exclude |
| `scripts/update_publications.py` | Rebuilds `publications.json` from arXiv + `extra.json` |
| `.github/workflows/update-publications.yml` | Runs the script every Monday and commits new papers |

## Common tasks

- **New paper on arXiv:** nothing to do — it appears automatically within a week. To force it now: *Actions → Update publications from arXiv → Run workflow*.
- **Add the journal reference / DOI / PDF of a paper:** edit its entry in `data/extra.json` (key = arXiv id), then run the workflow.
- **Add a paper that is not on arXiv:** add a `"manual:some-name"` entry in `data/extra.json` with title, authors, journal, year, doi, pdf.
- **Host a PDF in the site:** upload it to `papers/` and use `"pdf": "papers/file.pdf"` in `extra.json`.
