"""MkDocs hook: rewrite relative ``.ipynb`` links inside rendered notebooks.

The code tutorials live as ``.ipynb`` files under
``docs/tutorials/code/notebooks/`` and are rendered by mkdocs-jupyter. In the
notebook source, cross-notebook links (the ``Next →`` footers, inline
cross-references) are plain sibling links like ``06-declarative-math.ipynb`` so
they resolve correctly on GitHub, in Colab, and in Jupyter, where the notebooks
sit flat in one directory.

mkdocs-jupyter only rewrites such links for notebooks mounted via its
``notebook_dirs`` option; notebooks that live under ``docs/`` are never passed
through its ``rewrite_notebook_urls`` pass, and with the default
``markdown_cell_processor: jupyter`` mkdocs core never resolves them either. So
without this hook every in-notebook ``.ipynb`` link renders as a raw relative
path and 404s on the built site (each notebook becomes its own
``<slug>/`` directory under ``use_directory_urls``).

This hook runs after the page HTML is produced and rewrites each relative
``.ipynb`` link to the target page's final site URL, leaving the notebook
source untouched so the other viewing contexts keep working.
"""

import posixpath
from urllib.parse import urlsplit, urlunsplit

import mkdocs.plugins
from bs4 import BeautifulSoup
from mkdocs.utils import get_relative_url


# Run late, after mkdocs-jupyter has turned the notebook into HTML.
@mkdocs.plugins.event_priority(-50)
def on_page_content(html, page, config, files, **kwargs):
    src = page.file.src_uri
    if not src.endswith(".ipynb"):
        return html

    base = posixpath.dirname(src)
    soup = BeautifulSoup(html, "html.parser")
    changed = False

    for anchor in soup.find_all("a", href=True):
        href = anchor["href"]
        try:
            parts = urlsplit(href)
        except ValueError:
            continue
        # Skip absolute, external, anchor-only, or root-relative links.
        if parts.scheme or parts.netloc or not parts.path or parts.path.startswith("/"):
            continue
        if not parts.path.endswith(".ipynb"):
            continue

        target_src = posixpath.normpath(posixpath.join(base, parts.path))
        target = files.get_file_from_path(target_src)
        if target is None:
            continue

        new_path = get_relative_url(target.url, page.file.url)
        anchor["href"] = urlunsplit(("", "", new_path, parts.query, parts.fragment))
        changed = True

    return str(soup) if changed else html
