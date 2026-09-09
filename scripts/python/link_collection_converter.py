"""Generate a link collection HTML page from the spreadsheet source.

The script is intentionally lightweight so it can be described alongside a
blog post. It reads the curated spreadsheet, builds a table of contents, and
renders each entry as a small HTML snippet.
"""

from datetime import date, datetime
from html import escape
from pathlib import Path
from typing import List, Optional, Tuple

import pandas as pd


REPO_ROOT = Path(__file__).resolve().parents[2]
DATA_FILE = REPO_ROOT / "data" / "link_collection.xlsx"
OUTPUT_FILE = REPO_ROOT / "content" / "link-collection" / "link_collection.html"


def load_links(path: Path) -> pd.DataFrame:
    """Read the spreadsheet and drop rows that are entirely empty."""

    df = pd.read_excel(path)
    return df.dropna(how="all")


def optional_text(value) -> Optional[str]:
    """Return a stripped string if the cell has content; otherwise None."""

    if pd.isna(value):
        return None
    if isinstance(value, (date, datetime)):
        return value.strftime("%Y-%m-%d")
    text = str(value).strip()
    return text or None


def category_anchor(category: str) -> str:
    """Convert a category label to a lowercase anchor string."""

    return category.lower().replace(" ", "-")


def generate_sections(df: pd.DataFrame) -> Tuple[List[str], List[str]]:
    """Return the (toc_lines, html_lines) generated from the link rows."""

    entries = []
    for _, row in df.iterrows():
        category = optional_text(row.get("category"))
        title = optional_text(row.get("title"))
        url = optional_text(row.get("url"))

        # Skip rows missing the minimum fields for a useful entry.
        if not category or not title or not url:
            continue

        # Older entries also contain bare domains, which HTML treats as local paths.
        if "://" not in url:
            url = "https://" + url

        entries.append(
            {
                "category": category,
                "title": title,
                "url": url,
                "author": optional_text(row.get("author")),
                "keywords": optional_text(row.get("keywords")),
                "comment": optional_text(row.get("comment")),
                "media": optional_text(row.get("media")),
                "date": optional_text(row.get("date")),
            }
        )

    entries.sort(key=lambda entry: (entry["category"].lower(), entry["title"].lower()))

    toc_lines: List[str] = []
    html_lines: List[str] = []
    current_category: Optional[str] = None

    for entry in entries:
        category = entry["category"]
        if category != current_category:
            if current_category is not None:
                html_lines.append('<br class="small-break">')
            anchor = category_anchor(category)
            html_lines.append(f'<h1 id="{escape(anchor)}">{escape(category)}</h1>')
            toc_lines.append(f'<li><a href="#{escape(anchor)}">{escape(category)}</a></li>')
            current_category = category

        title_line = f'<a href="{escape(entry["url"])}">{escape(entry["title"])}</a>'
        if entry["author"]:
            title_line += f" | {escape(entry['author'])}"
        html_lines.append(f"<p>{title_line}</p>")

        if entry["keywords"]:
            html_lines.append(
                f"<p><strong>keywords:</strong> {escape(entry['keywords'])}</p>"
            )
        if entry["comment"]:
            html_lines.append(
                f"<p><strong>comment:</strong> {escape(entry['comment'])}</p>"
            )

        info_line = []
        if entry["media"]:
            info_line.append(entry["media"])
        if entry["date"]:
            info_line.append(entry["date"])
        if info_line:
            html_lines.append(f"<p><strong>info:</strong> {escape(' | '.join(info_line))}</p>")

        html_lines.append('<br class="small-break">')

    return toc_lines, html_lines


def write_html(lines: List[str], path: Path) -> None:
    """Persist the rendered HTML to the expected output path."""

    path.parent.mkdir(parents=True, exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        for line in lines:
            f.write(line + "\n")


def main() -> None:
    df = load_links(DATA_FILE)
    toc_lines, html_lines = generate_sections(df)

    final_html_lines = ["<ul>", *toc_lines, "</ul>", *html_lines]
    write_html(final_html_lines, OUTPUT_FILE)

    print(f"wrote to {OUTPUT_FILE}")


if __name__ == "__main__":
    main()
