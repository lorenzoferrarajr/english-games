#!/usr/bin/env python3
"""Build stand-alone games: one self-contained HTML file per game.

Each game's index.html loads shared files (../shared/...), its template
(../templates/<name>/...) and its own content (game.js). This script copies all of
those stylesheets and scripts into the page itself, so the result is a single
.html file that works anywhere: opened from disk, emailed, put on a USB stick or on
any web server. Nothing else is needed (no internet either).

Usage:
  python3 build.py                 build every game, plus the games page, into dist/
  python3 build.py number-words    build only these games

Output:
  dist/index.html                  the games page (links to the files below)
  dist/<game>.html                 one file per game

Playing and developing need no build: the games work straight from their folders.
Build only to share a game as a single file. Never edit the files in dist/.
"""
import base64
import os
import re
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
DIST = os.path.join(ROOT, "dist")
NOT_GAMES = {"shared", "templates", "dist"}

LINK_CSS = re.compile(r'<link rel="stylesheet" href="([^"]+)">')
SCRIPT_SRC = re.compile(r'<script src="([^"]+)"></script>')
# Anything still pointing at a local file after inlining (other than another page)
LOCAL_REF = re.compile(r'(?:src|href)="(?!https?:|data:|#|mailto:)([^"]*)"|url\((?!["\']?data:)([^)]*)\)')


def games():
    return sorted(
        name
        for name in os.listdir(ROOT)
        if name not in NOT_GAMES
        and not name.startswith(".")
        and os.path.isfile(os.path.join(ROOT, name, "index.html"))
    )


def read(path):
    with open(path, encoding="utf-8") as f:
        return f.read()


def inline(html, page_dir):
    """Replace stylesheet links and script tags with the files' contents."""

    def css(match):
        text = read(os.path.join(page_dir, match.group(1)))
        if "</style" in text:
            sys.exit(f"build: {match.group(1)} contains </style, can't inline it")
        return f"<style>/* {match.group(1)} */\n{text}</style>"

    def js(match):
        text = read(os.path.join(page_dir, match.group(1)))
        # "</script" inside a string would end the inline script early
        text = text.replace("</script", "<\\/script")
        return f"<script>/* {match.group(1)} */\n{text}</script>"

    html = LINK_CSS.sub(css, html)
    return SCRIPT_SRC.sub(js, html)


def check(html, name):
    """Stop if the page still needs a file next to it (inlined code is skipped: its
    comments mention file names, and pictures are drawn as inline SVG)."""
    markup = re.sub(r"<script>.*?</script>", "", html, flags=re.S)
    css = "".join(re.findall(r"<style>(.*?)</style>", html, flags=re.S))
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    markup = re.sub(r"<style>.*?</style>", "", markup, flags=re.S) + css
    for match in LOCAL_REF.finditer(markup):
        ref = (match.group(1) or match.group(2) or "").strip("'\"")
        if ref and not ref.endswith(".html"):
            sys.exit(f"build: {name} still refers to '{ref}'; inline it or add it to build.py")


def stamp(html):
    note = (
        "<!-- English Games, (c) 2026 Lorenzo Ferrara. Code: PolyForm Noncommercial License 1.0.0;\n"
        "     drawings and texts: CC BY-NC 4.0. Free for noncommercial use only.\n"
        "     Built by build.py from the source in the english-games repository: don't edit this file. -->"
    )
    return html.replace("<!doctype html>", "<!doctype html>\n" + note, 1)


def build_game(name):
    page_dir = os.path.join(ROOT, name)
    html = inline(read(os.path.join(page_dir, "index.html")), page_dir)
    html = html.replace('href="../index.html"', 'href="index.html"')  # 🏠 → the games page in dist/
    check(html, name)
    write(name + ".html", stamp(html))


def build_index(names):
    html = inline(read(os.path.join(ROOT, "index.html")), ROOT)
    for name in names:
        html = html.replace(f'href="{name}/index.html"', f'href="{name}.html"')
    # The home-screen icon goes inside the page too
    with open(os.path.join(ROOT, "apple-touch-icon.png"), "rb") as f:
        icon = "data:image/png;base64," + base64.b64encode(f.read()).decode("ascii")
    html = html.replace('href="apple-touch-icon.png"', f'href="{icon}"')
    check(html, "index.html")
    write("index.html", stamp(html))


def write(filename, html):
    os.makedirs(DIST, exist_ok=True)
    path = os.path.join(DIST, filename)
    with open(path, "w", encoding="utf-8") as f:
        f.write(html)
    print(f"  dist/{filename}  ({len(html.encode('utf-8')) // 1024} KB)")


def main():
    all_games = games()
    wanted = sys.argv[1:] or all_games
    unknown = [name for name in wanted if name not in all_games]
    if unknown:
        sys.exit("build: unknown game(s): " + ", ".join(unknown) + "\nGames: " + ", ".join(all_games))
    for name in wanted:
        build_game(name)
    if not sys.argv[1:]:
        build_index(all_games)


if __name__ == "__main__":
    main()
