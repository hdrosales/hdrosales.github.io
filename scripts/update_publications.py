#!/usr/bin/env python3
"""Rebuild data/publications.json from arXiv plus data/extra.json.

Runs weekly in GitHub Actions (.github/workflows/update-publications.yml) and
can be run by hand:  python3 scripts/update_publications.py

- Asks the arXiv API for every paper by H. D. Rosales / H. Diego Rosales.
- Merges the hand-kept data in data/extra.json (journal refs, DOIs, PDF links,
  papers that are not on arXiv, ids to exclude).
- If arXiv cannot be reached, the existing publications.json is left untouched.
"""
import json, re, sys, time, urllib.parse, urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "data" / "publications.json"
EXTRA = ROOT / "data" / "extra.json"

QUERIES = ["au:Rosales_H AND cat:cond-mat*", "au:Rosales_H AND cat:physics*"]
NAME_RE = re.compile(r"^(H\.?\s*(D\.?|Diego)|H[eé]ctor\s+Diego|Diego)\s+Rosales$", re.I)
NS = {"a": "http://www.w3.org/2005/Atom", "x": "http://arxiv.org/schemas/atom"}

TAGS = [
    ("Skyrmions", r"skyrmion|bimeron|meron|antiskyrmion|z2 vortic"),
    ("Spin liquids", r"spin liquid|coulomb phase|pinch-line|spin ice|kagome ice"),
    ("Frustrated magnetism", r"frustrat|order.by.disorder|kagome|triangular|honeycomb|pyrochlore"),
    ("Topology & transport", r"topolog|chern|hall effect|itinerant|magnon"),
    ("Low-dimensional systems", r"\bchains?\b|ladder|spin tube|one-dimensional"),
    ("Magnetoelastic & phonons", r"phonon|magnetoelastic|elastic|strain|peierls"),
    ("Machine learning", r"machine learning|neural"),
    ("Statistical physics", r"kawasaki|phase ordering|reconstituting|coarsening"),
]


def fetch(query, tries=4):
    url = "https://export.arxiv.org/api/query?" + urllib.parse.urlencode(
        {"search_query": query, "start": 0, "max_results": 300, "sortBy": "submittedDate"})
    for k in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "diegorosales.ar publication updater"})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read()
        except Exception as e:  # network hiccup or 429/503
            print(f"arXiv attempt {k+1} failed: {e}", file=sys.stderr)
            time.sleep(10 * (k + 1))
    raise RuntimeError("arXiv unreachable")


def clean(s):
    return re.sub(r"\s+", " ", s or "").strip()


def parse(xml):
    out = {}
    for e in ET.fromstring(xml).findall("a:entry", NS):
        full = e.find("a:id", NS).text.split("/abs/")[1]
        aid = re.sub(r"v\d+$", "", full)
        authors = [clean(a.find("a:name", NS).text) for a in e.findall("a:author", NS)]
        if not any(NAME_RE.match(a) for a in authors):
            continue
        jr = e.find("x:journal_ref", NS)
        doi = e.find("x:doi", NS)
        out[aid] = {
            "id": aid,
            "arxiv": aid,
            "title": clean(e.find("a:title", NS).text),
            "authors": authors,
            "abstract": clean(e.find("a:summary", NS).text),
            "year": int(e.find("a:published", NS).text[:4]),
            "date": e.find("a:published", NS).text[:10],
            "category": e.find("x:primary_category", NS).get("term"),
            "journal": clean(jr.text) if jr is not None else "",
            "doi": clean(doi.text) if doi is not None else "",
        }
    return out


def tag(p):
    text = (p["title"] + " " + p.get("abstract", "")).lower()
    return [name for name, rx in TAGS if re.search(rx, text)]


def main():
    extra = json.loads(EXTRA.read_text())
    papers = {}
    try:
        for i, q in enumerate(QUERIES):
            if i:
                time.sleep(4)  # arXiv asks for a pause between calls
            papers.update(parse(fetch(q)))
    except RuntimeError as e:
        print(f"{e}; keeping existing {OUT.name}", file=sys.stderr)
        return 0
    if len(papers) < 10:  # something odd came back; do not overwrite good data
        print(f"only {len(papers)} papers from arXiv; keeping existing file", file=sys.stderr)
        return 0

    for x in extra.get("exclude", []):
        papers.pop(x, None)
    for key, over in extra.get("papers", {}).items():
        if key.startswith("manual:"):
            p = {"id": key, "arxiv": "", "abstract": "", "category": "", "date": f"{over['year']}-01-01"}
            p.update(over)
            papers[key] = p
        elif key in papers:
            papers[key].update(over)

    out = []
    for p in papers.values():
        p.setdefault("pdf", "")
        p.setdefault("featured", False)
        p["tags"] = tag(p)
        out.append(p)
    out.sort(key=lambda p: (p["year"], p.get("date", "")), reverse=True)

    new = json.dumps({"updated": time.strftime("%Y-%m-%d"), "count": len(out), "papers": out},
                     ensure_ascii=False, indent=1)
    old = OUT.read_text() if OUT.exists() else ""
    # Only rewrite when the paper list itself changed (ignore the date line).
    if re.sub(r'"updated": "[^"]*"', "", old) != re.sub(r'"updated": "[^"]*"', "", new):
        OUT.write_text(new + "\n")
        print(f"wrote {len(out)} papers")
    else:
        print("no changes")
    return 0


if __name__ == "__main__":
    sys.exit(main())
