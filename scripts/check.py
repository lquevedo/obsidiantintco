#!/usr/bin/env python3
"""Consistency checks for the site. Standard library only.

Run from anywhere:  python3 scripts/check.py
Exits 1 and lists every problem if anything is out of sync.

index.html is the source of truth for business info, package prices, nav and footer.
"""

import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://obsidiantint.co"
MAX_IMAGE_BYTES = 200 * 1000

# Dollar amounts that are not package prices: (file, amount).
NON_PACKAGE_AMOUNTS = {
    ("blog/nc-window-tint-laws-2026.html", "$50"),  # state fine
    ("docs/DESIGN_SYSTEM.md", "$000"),  # placeholder in the card scaffold
}

HOME = ROOT / "index.html"
TEMPLATE = ROOT / "docs/PAGE_TEMPLATE.md"
PAGES = [HOME] + sorted(
    p
    for p in ROOT.rglob("*.html")
    # Skip dot folders: .claude/worktrees can hold full copies of the site.
    if p != HOME and not any(part.startswith(".") for part in p.relative_to(ROOT).parts)
)
DOCS = [ROOT / "CLAUDE.md", ROOT / "README.md"] + sorted((ROOT / "docs").glob("*.md"))

errors = []


def fail(path, message):
    errors.append(f"{path.relative_to(ROOT)}: {message}")


class Page(HTMLParser):
    """Collects element ids, URLs and JSON-LD blocks from one page."""

    def __init__(self, path):
        super().__init__()
        self.ids, self.urls, self.json_ld = set(), [], []
        self._in_json_ld = False
        self.feed(path.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get("id"):
            self.ids.add(attrs["id"])
        for name in ("href", "src"):
            if attrs.get(name):
                self.urls.append(attrs[name])
        for candidate in (attrs.get("srcset") or "").split(","):
            if candidate.strip():
                self.urls.append(candidate.split()[0])
        if tag == "meta" and (attrs.get("content") or "").startswith(SITE):
            self.urls.append(attrs["content"])
        if tag == "script" and attrs.get("type") == "application/ld+json":
            self._in_json_ld = True
            self.json_ld.append("")

    def handle_endtag(self, tag):
        if tag == "script":
            self._in_json_ld = False

    def handle_data(self, data):
        if self._in_json_ld:
            self.json_ld[-1] += data


def resolve(url, base):
    """Return the local file a URL points to, or None if it is external."""
    if url == SITE or url.startswith(SITE + "/"):
        url = url[len(SITE):] or "/"
    parts = urlsplit(url)
    if parts.scheme or parts.netloc:
        return None
    path = unquote(parts.path)
    if not path:
        return base
    target = ROOT / path.lstrip("/") if path.startswith("/") else base.parent / path
    target = target.resolve()
    return target / "index.html" if target.is_dir() else target


def json_strings(value):
    if isinstance(value, dict):
        value = list(value.values())
    if isinstance(value, list):
        for item in value:
            yield from json_strings(item)
    elif isinstance(value, str):
        yield value


def check_links(parsed):
    for path, page in parsed.items():
        urls = list(page.urls)
        for block in page.json_ld:
            try:
                data = json.loads(block)
            except ValueError as exc:
                fail(path, f"invalid JSON-LD ({exc})")
                continue
            urls += [s for s in json_strings(data) if s.startswith(SITE)]
        for url in dict.fromkeys(urls):
            target = resolve(url, path)
            if target is None:
                continue
            fragment = urlsplit(url).fragment
            if not target.is_file():
                fail(path, f"broken link or missing file: {url}")
            elif fragment and target in parsed and fragment not in parsed[target].ids:
                fail(path, f"no element with id for anchor: {url}")

    for path in sorted((ROOT / "css").glob("*.css")):
        for url in re.findall(r"url\(['\"]?([^'\")]+)", path.read_text(encoding="utf-8")):
            if url.startswith("data:"):
                continue
            target = resolve(url, path)
            if target is not None and not target.is_file():
                fail(path, f"missing file: {url}")


def business_blocks(blocks):
    for block in blocks:
        try:
            data = json.loads(block)
        except ValueError:
            continue  # reported by check_links
        if data.get("@type") == "AutomotiveBusiness":
            yield data


def check_business_info(parsed):
    expected = next(business_blocks(parsed[HOME].json_ld), None)
    if expected is None:
        fail(HOME, "no AutomotiveBusiness JSON-LD")
        return
    template = TEMPLATE.read_text(encoding="utf-8")
    template_blocks = re.findall(
        r'<script type="application/ld\+json">(.*?)</script>', template, re.S
    )
    sources = {path: page.json_ld for path, page in parsed.items()}
    sources[TEMPLATE] = template_blocks
    for path, blocks in sources.items():
        found = list(business_blocks(blocks))
        if not found:
            fail(path, "no AutomotiveBusiness JSON-LD")
        elif any(data != expected for data in found):
            fail(path, "AutomotiveBusiness JSON-LD differs from index.html")

    phone = re.sub(r"\D", "", expected["telephone"])[-10:]
    address = expected["address"]
    for path in PAGES + DOCS:
        text = path.read_text(encoding="utf-8")
        numbers = re.findall(r"(?<!\d)\(?\d{3}\)?[-. ]\d{3}[-. ]\d{4}(?!\d)", text)
        numbers += re.findall(r"tel:([+\d]+)", text)
        for number in dict.fromkeys(numbers):
            if "555-01" in number:  # reserved fictional range, used in form placeholders
                continue
            if re.sub(r"\D", "", number)[-10:] != phone:
                fail(path, f"phone number differs from index.html: {number}")

    claude = (ROOT / "CLAUDE.md").read_text(encoding="utf-8")
    full_address = "{streetAddress}, {addressLocality}, {addressRegion} {postalCode}".format(**address)
    if full_address not in claude:
        fail(ROOT / "CLAUDE.md", f"address differs from index.html: {full_address}")


def check_prices():
    home = HOME.read_text(encoding="utf-8")
    prices = set(re.findall(r'package-card__price-amount">(\$\d+)', home))
    if not prices:
        fail(HOME, "no package prices found")
    for path in PAGES + DOCS:
        name = path.relative_to(ROOT).as_posix()
        for amount in dict.fromkeys(re.findall(r"\$\d[\d,]*", path.read_text(encoding="utf-8"))):
            if amount not in prices and (name, amount) not in NON_PACKAGE_AMOUNTS:
                fail(path, f"{amount} is not a package price in index.html")


def shared_block(path, tag, css_class):
    """Extract the site header/footer, minus differences allowed between pages."""
    text = path.read_text(encoding="utf-8")
    match = re.search(rf'<{tag} class="{css_class}".*?</{tag}>', text, re.S)
    if not match:
        return None
    block = match.group(0)
    block = block.replace('href="#hero"', 'href="/"')
    block = block.replace('href="#', 'href="/#')
    block = re.sub(r'(?<=[" ])/?images/', "/images/", block)
    block = block.replace(" nav__link--active", "")
    # Subpages have a call button because only the homepage has the promo banner.
    block = re.sub(r'<li>\s*<a class="nav__cta".*?</li>', "", block, flags=re.S)
    return re.sub(r"\s+", " ", block)


def check_shared_markup():
    for tag, css_class in (("header", "site-header"), ("footer", "site-footer")):
        expected = shared_block(HOME, tag, css_class)
        for path in PAGES + [TEMPLATE]:
            block = shared_block(path, tag, css_class)
            if block is None:
                fail(path, f"no .{css_class}")
            elif block != expected:
                fail(path, f".{css_class} differs from index.html")


def check_sitemap():
    path = ROOT / "sitemap.xml"
    listed = set(re.findall(r"<loc>\s*(.*?)\s*</loc>", path.read_text(encoding="utf-8")))
    expected = set()
    for page in PAGES:
        url = "/" + page.relative_to(ROOT).as_posix()
        expected.add(SITE + re.sub(r"/index\.html$", "/", url))
    for url in sorted(expected - listed):
        fail(path, f"missing page: {url}")
    for url in sorted(listed - expected):
        fail(path, f"lists a page that does not exist: {url}")


def check_css_colors():
    for path in sorted((ROOT / "css").glob("*.css")):
        text = path.read_text(encoding="utf-8")
        # Blank out comments, :root and data URIs, keeping line numbers intact.
        for pattern in (r"/\*.*?\*/", r":root\s*\{.*?\}", r'url\("data:.*?"\)'):
            text = re.sub(pattern, lambda m: re.sub(r"[^\n]", " ", m.group(0)), text, flags=re.S)
        for number, line in enumerate(text.splitlines(), 1):
            for color in re.findall(r"#[0-9a-fA-F]{3,8}\b(?=[^{]*$)|\b(?:rgb|hsl)a?\([^)]*\)", line):
                fail(path, f"line {number}: raw color {color}, use a custom property")


def check_images():
    for path in sorted((ROOT / "images").rglob("*")):
        if path.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp"}:
            size = path.stat().st_size
            if size > MAX_IMAGE_BYTES:
                fail(path, f"{size // 1000} KB, limit is {MAX_IMAGE_BYTES // 1000} KB")


def main():
    parsed = {path: Page(path) for path in PAGES}
    check_links(parsed)
    check_business_info(parsed)
    check_prices()
    check_shared_markup()
    check_sitemap()
    check_css_colors()
    check_images()
    if errors:
        print(f"{len(errors)} problem(s) found:")
        for error in errors:
            print(f"  - {error}")
        return 1
    print(f"All checks passed ({len(PAGES)} pages).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
