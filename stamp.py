#!/usr/bin/env python3
"""Prepare the site for GitHub Pages so every release loads fresh files.

GitHub Pages tells browsers to keep files for 10 minutes, and an iPad home-screen app
keeps its own copies. Without help, a tablet can mix old and new files after an update
(an old kit.js with new pages). This script copies the site into a folder and, in
every page:

- adds each stylesheet's and script's fingerprint to its address
  (kit.js -> kit.js?v=3f9a0c1e): a changed file gets a new address, so browsers fetch
  it; unchanged files (like the big recordings.js) stay cached;
- adds the release to links between pages (shapes/index.html?r=<release>), so a page
  opened from a new page is new too;
- adds <meta name="release" content="<release>">, and writes release.txt: settings.js
  compares them when a page opens and reloads it if there is a newer release.

The source files are not changed: run it only for publishing (.github/workflows/pages.yml
does, on every push to main). Locally, serve.py turns caching off instead.

Usage:  python3 stamp.py OUTPUT_DIR [RELEASE]   (RELEASE: default $GITHUB_SHA or "dev")
"""
import hashlib
import os
import re
import shutil
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
SKIP = {"dist", "node_modules", "__pycache__"}  # and every dotfile/dotfolder (.git, .github, .certs)

REF = re.compile(r'(<(?:script|link)\b[^>]*?\b(?:src|href)=")([^"#?]+)(")')
PAGE_LINK = re.compile(r'(<a\b[^>]*?\bhref=")([^"#?:]+\.html)(")')


def copy_site(out):
    if os.path.exists(out):
        shutil.rmtree(out)

    def ignore(folder, names):
        return [n for n in names if n.startswith(".") or n in SKIP or os.path.join(folder, n) == out]

    shutil.copytree(ROOT, out, ignore=ignore)


def fingerprint(path, cache={}):
    if path not in cache:
        with open(path, "rb") as f:
            cache[path] = hashlib.sha256(f.read()).hexdigest()[:10]
    return cache[path]


def stamp_page(path, release):
    folder = os.path.dirname(path)
    with open(path, encoding="utf-8") as f:
        html = f.read()

    def asset(match):
        target = match.group(2)
        file = os.path.normpath(os.path.join(folder, target))
        if "//" in target or not os.path.isfile(file):
            return match.group(0)
        return f"{match.group(1)}{target}?v={fingerprint(file)}{match.group(3)}"

    html = REF.sub(asset, html)
    html = PAGE_LINK.sub(lambda m: f"{m.group(1)}{m.group(2)}?r={release}{m.group(3)}", html)
    meta = f'<meta name="release" content="{release}">'
    html = re.sub(r"(<meta charset=\"utf-8\">)", r"\1\n  " + meta, html, count=1)
    if meta not in html:
        sys.exit(f"stamp: {path} has no <meta charset=\"utf-8\">")
    with open(path, "w", encoding="utf-8") as f:
        f.write(html)


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    out = os.path.abspath(sys.argv[1])
    release = (sys.argv[2] if len(sys.argv) > 2 else os.environ.get("GITHUB_SHA", "dev"))[:12]
    copy_site(out)
    pages = 0
    for folder, _, files in os.walk(out):
        for name in files:
            if name.endswith(".html"):
                stamp_page(os.path.join(folder, name), release)
                pages += 1
    with open(os.path.join(out, "release.txt"), "w") as f:
        f.write(release + "\n")
    print(f"stamp: {pages} pages in {out}, release {release}")


if __name__ == "__main__":
    main()
