#!/usr/bin/env python3
"""Generate the **Plugins** section of ``docs/catalog.md`` from the plugin catalog.

The module catalog on that page is *live* (``catalog.js`` fetches the ecosystem
ledger ``viva-catalog`` publishes). Workbench **plugins** are different: they are a
small, hand-curated list that installs and enables differently from modules, so
they get their own sibling catalog — ``viva_superpowers/catalog/plugins.json``,
read by ``viva_superpowers.catalog.load_plugins()`` (the same package that ships
``modules.json`` / ``canonical_registry()``). This script renders that list to
static cards and writes them into ``docs/catalog.md``, between the markers

    <!-- BEGIN GENERATED PLUGINS -->  …  <!-- END GENERATED PLUGINS -->

so the generated markdown is committed (like ``catalog-data.json`` is). Re-run it
whenever ``plugins.json`` changes; nothing else on the page is touched.

The committed cards also serve as the **offline / pre-publish fallback**: when
``viva-catalog`` publishes ``plugins.json`` to gh-pages, ``catalog.js`` fetches it
and re-renders the ``.plg-grid`` live (see ``data-plugins-live`` on ``#cat-root``),
degrading to these static cards if the fetch fails.

Source of the plugin list, in priority order:
  1. ``--plugins-json PATH``           — read a plugins.json file directly
  2. ``viva_superpowers.catalog.load_plugins()`` if importable (authoritative)
  3. ``--url`` / the default GitHub raw ``plugins.json`` on viva-superpowers@main

Usage:  python scripts/gen_plugins.py [--plugins-json PATH] [--url URL] [--check]
"""
from __future__ import annotations

import argparse
import html
import json
import re
import sys
import urllib.request
from pathlib import Path

CATALOG_MD = Path(__file__).resolve().parent.parent / "docs" / "catalog.md"
BEGIN = "<!-- BEGIN GENERATED PLUGINS -->"
END = "<!-- END GENERATED PLUGINS -->"
DEFAULT_URL = (
    "https://raw.githubusercontent.com/vivarium-collective/viva-superpowers/"
    "main/viva_superpowers/catalog/plugins.json"
)


def load_plugins(plugins_json: str | None, url: str) -> list[dict]:
    """Fetch the plugin catalog from the first available source."""
    if plugins_json:
        data = json.loads(Path(plugins_json).read_text(encoding="utf-8"))
        return data if isinstance(data, list) else []
    try:
        from viva_superpowers.catalog import load_plugins as _lp  # noqa: PLC0415
        plugins = _lp()
        if plugins:
            return plugins
    except Exception:  # noqa: BLE001 — not installed / read error → fall back to the raw file
        pass
    req = urllib.request.Request(url, headers={"User-Agent": "viva-docs-gen-plugins"})
    with urllib.request.urlopen(req, timeout=60) as resp:
        data = json.loads(resp.read())
    return data if isinstance(data, list) else []


def esc(s: object) -> str:
    return html.escape(str("" if s is None else s), quote=True)


def card(p: dict) -> str:
    name = p.get("name", "")
    display = p.get("display_name") or name
    desc = p.get("description", "")
    repo = p.get("repo", "")
    pip = p.get("pip") or name
    adds = [a for a in (p.get("adds") or []) if a]
    requires = [r for r in (p.get("requires") or []) if r]
    tags = [t for t in (p.get("tags") or []) if t]
    status = p.get("status", "")

    repo_label = repo.rstrip("/").rsplit("/", 1)[-1] if repo else ""
    parts = [
        f'<div class="cat-card plg-card" data-tags="{esc(" ".join(tags))}">',
        '  <div class="cat-card-head">',
        f'    <h3>{esc(display)}</h3>',
    ]
    if repo:
        parts.append(
            f'    <a class="cat-repo" href="{esc(repo)}" target="_blank" '
            f'rel="noopener">{esc(repo_label)} ↗</a>'
        )
    parts.append('  </div>')
    if desc:
        parts.append(f'  <p class="cat-desc">{esc(desc)}</p>')
    if tags:
        chips = "".join(f'<span class="cat-tag">{esc(t)}</span>' for t in tags)
        if status and status != "active":
            chips += f'<span class="cat-tag plg-status">{esc(status)}</span>'
        parts.append(f'  <div class="cat-tags">{chips}</div>')
    if adds:
        items = "".join(f"<li>{esc(a)}</li>" for a in adds)
        parts.append(f'  <div class="plg-adds"><span class="plg-lab">Adds</span><ul>{items}</ul></div>')
    if requires:
        reqs = "".join(f'<code class="plg-cap">{esc(r)}</code>' for r in requires)
        parts.append(
            f'  <div class="plg-requires"><span class="plg-lab">Requires</span>{reqs}</div>'
        )
    parts.append('  <div class="cat-card-foot plg-enable">')
    parts.append('    <span class="plg-lab">Enable</span>')
    parts.append(f'    <code class="plg-cmd">pip install {esc(pip)}</code>')
    parts.append(
        f'    <code class="plg-cmd">plugins: [{esc(name)}]  <span class="plg-cmd-note">'
        f'# in workspace.yaml</span></code>'
    )
    parts.append('  </div>')
    parts.append('</div>')
    return "\n".join(parts)


def render(plugins: list[dict]) -> str:
    plugins = sorted(plugins, key=lambda p: (p.get("display_name") or p.get("name") or "").lower())
    cards = "\n".join(card(p) for p in plugins)
    n = len(plugins)
    return f"""{BEGIN}

## Plugins

**Workbench plugins** extend the dashboard itself — a plugin adds API routes, a
rail panel, or chat tools via an entry-point, and is turned on **per workspace**.
They are curated separately from modules and, crucially, **enable differently**:
a module is added to a workspace with the `/viva-catalog` skill (`install <name>`),
but a plugin is installed with **`pip`** and then listed under **`plugins:` in
`workspace.yaml`** — there is no `/viva-catalog install` line for a plugin.

!!! info "Enabling a plugin"
    1. Install the package: `pip install <pip-spec>` (shown on each card).
    2. Add its slug to your workspace: `plugins: [<name>]` in `workspace.yaml`.
    3. Restart the workbench server — the plugin's panel / routes appear.

    A plugin with a **Requires** capability (e.g. `3d_pack`) only activates in a
    workspace that provides it.

This list is generated from the curated plugin catalog
([`viva_superpowers/catalog/plugins.json`](https://github.com/vivarium-collective/viva-superpowers/blob/main/viva_superpowers/catalog/plugins.json),
read by `viva_superpowers.catalog.load_plugins()`) — regenerate it with
`python scripts/gen_plugins.py`.

<div class="cat-grid plg-grid" markdown="0">
{cards}
</div>

<p class="cat-count">{n} plugin{"s" if n != 1 else ""} in the catalog.</p>

{END}
"""


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--plugins-json", default=None, help="path to a plugins.json to read")
    ap.add_argument("--url", default=DEFAULT_URL, help="raw plugins.json URL fallback")
    ap.add_argument("--out", default=str(CATALOG_MD))
    ap.add_argument("--check", action="store_true",
                    help="exit non-zero if the file would change (CI drift guard)")
    args = ap.parse_args()

    plugins = load_plugins(args.plugins_json, args.url)
    if not plugins:
        print("error: no plugins found in the catalog", file=sys.stderr)
        return 2
    section = render(plugins)

    out = Path(args.out)
    text = out.read_text(encoding="utf-8")
    if BEGIN in text and END in text:
        new = re.sub(
            re.escape(BEGIN) + r".*?" + re.escape(END),
            lambda _m: section.strip(),
            text,
            flags=re.DOTALL,
        )
    else:
        new = text.rstrip() + "\n\n" + section.strip() + "\n"

    if args.check:
        if new != text:
            print(f"{out} is stale — run: python scripts/gen_plugins.py", file=sys.stderr)
            return 1
        print(f"{out} is up to date ({len(plugins)} plugins)", file=sys.stderr)
        return 0

    out.write_text(new, encoding="utf-8")
    print(f"wrote {out}: {len(plugins)} plugins", file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
