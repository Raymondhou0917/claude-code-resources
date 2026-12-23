#!/usr/bin/env python3
"""Build the public site from an explicit allowlist, never the repository root."""
from pathlib import Path
import hashlib, html, json, re, shutil, subprocess
import xml.etree.ElementTree as ET
ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "dist"
# Fail closed on stale output; CI starts clean. Rebuild locally into a new directory.
if OUT.exists() and any(OUT.iterdir()):
    raise SystemExit("dist is not empty; archive it before rebuilding")
# Keep the Chinese heading subsets in sync with every page, including inline JS copy.
# The manifest is generated from the actual font cmap; hashes catch stale manifests.
pages = [ROOT / 'index.html', ROOT / '404.html', *sorted((ROOT / 'learn').rglob('*.html'))]
cjk = set(re.findall(r'[\u3400-\u9fff\uf900-\ufaff\U00020000-\U0003134f]', ''.join(html.unescape(p.read_text()) for p in pages)))
for name, coverage in json.loads((ROOT / 'fonts/coverage.json').read_text()).items():
    if hashlib.sha256((ROOT / 'fonts' / name).read_bytes()).hexdigest() != coverage['sha256']:
        raise SystemExit(f'{name}: stale font coverage; run scripts/subset-fonts.py')
    missing = cjk - set(coverage['characters'])
    if missing:
        raise SystemExit(f'{name}: missing glyphs {"".join(sorted(missing))}; run scripts/subset-fonts.py')
OUT.mkdir(exist_ok=True)
FILES = ['index.html', 'styles.css', 'robots.txt', 'sitemap.xml', '404.html', '_headers', 'site.webmanifest']
# New lessons and downloadable files require explicit public review.
# Do not recursively publish course folders or incidental files.
PUBLIC_CONTENT = (ROOT / 'scripts/public-content.txt').read_text().splitlines()
for path in FILES + PUBLIC_CONTENT:
    src = ROOT / path
    if (not src.is_file() or src.resolve() != src or
            (path not in FILES and not path.startswith(('learn/', 'starter-kit/', 'env-installer/', 'images/'))) or
            '..' in src.parts):
        raise SystemExit(f'Invalid public resource: {path}')
    if src.suffix in {'.md', '.html', '.sh', '.js'}:
        text = src.read_text()
        if re.search(r'僅供付費學員|僅限購買本課程|禁止公開轉載|lifehacker-tw/(?:ai-agent-bootcamp|claude-code-mini-course)(?:/|$)', text):
            raise SystemExit(f'Check permission before publishing {path}')
    target = OUT / path
    target.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(src, target)
DIRS = ['assets/ramka', 'fonts']
ALLOWED = {
    "assets/ramka": {".js", ".css"},
    "fonts": {".woff2"},
}
for folder in DIRS:
    for src in (ROOT / folder).rglob("*"):
        if not src.is_file() or src.is_symlink() or any(x.startswith(".") for x in src.relative_to(ROOT).parts):
            continue
        if any(part in {"tests", "_originals-backup"} for part in src.parts):
            continue
        if src.suffix.lower() not in ALLOWED[folder] and src != ROOT / 'fonts/OFL.txt' and not (src.parent == ROOT / 'assets/ramka' and (src.name.endswith('.LEGAL.txt') or src.name == 'THIRD-PARTY-LICENSES.txt')):
            continue
        target = OUT / src.relative_to(ROOT)
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(src, target)
# Each page uses its own committed content date, never the deployment date.
page_sources = {
    'https://cc.lifehacker.tw/': ['index.html', 'styles.css'],
    'https://cc.lifehacker.tw/learn/ai-agent-basics/': ['learn/ai-agent-basics/index.html', 'learn/learn.css', 'styles.css'],
    'https://cc.lifehacker.tw/learn/mac-setup/': ['learn/mac-setup/index.html', 'learn/learn.css', 'styles.css'],
    'https://cc.lifehacker.tw/learn/ai-video-editing/': ['learn/ai-video-editing/index.html', 'learn/learn.css', 'styles.css'],
}
for slug in ('first-task', 'project-handoff', 'multi-agent'):
    page_sources[f'https://cc.lifehacker.tw/learn/{slug}/'] = [
        f'learn/{slug}/index.html', 'learn/learn.css', 'learn/practice.css', 'learn/practice.js', 'styles.css',
    ]
namespace = 'http://www.sitemaps.org/schemas/sitemap/0.9'
ET.register_namespace('', namespace)
tree = ET.parse(OUT / 'sitemap.xml')
for entry in tree.getroot():
    sources = page_sources[entry.find(f'{{{namespace}}}loc').text] + ['learn/reader.css', 'learn/reader.js', 'learn/analytics.js']
    if not (OUT / sources[0]).is_file():
        raise SystemExit(f'Missing public page: {sources[0]}')
    lastmod = entry.find(f'{{{namespace}}}lastmod')
    if lastmod is not None:
        entry.remove(lastmod)
    # New preview pages have no commit yet; don't inherit an older CSS date.
    committed = subprocess.check_output(['git', 'log', '-1', '--format=%cI', '--', sources[0]], cwd=ROOT, text=True).strip()
    if committed:
        value = subprocess.check_output(['git', 'log', '-1', '--format=%cI', '--', *sources], cwd=ROOT, text=True).strip()
        ET.SubElement(entry, f'{{{namespace}}}lastmod').text = value
ET.indent(tree, space='  ')
tree.write(OUT / 'sitemap.xml', encoding='UTF-8', xml_declaration=True)
print(f"Published {sum(1 for p in OUT.rglob('*') if p.is_file())} allowlisted files")
