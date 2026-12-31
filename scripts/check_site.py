"""Checks that the README and the page in `site` name the same libraries and the same supported products.

Exit code 0 when they agree, 1 with one line per difference otherwise.
"""

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REPOSITORY = re.compile(r"https://github\.com/piotr-janczukowicz/([\w-]+)")
HUB = "api-java-hub"


def plain(cell: str) -> str:
    """The text of a Markdown or HTML table cell, without its markup."""
    return re.sub(r"\[([^\]]*)\]\([^)]*\)|<[^>]+>", lambda match: match[1] or "", cell).strip()


def readme_products(readme: str) -> set[tuple[str, ...]]:
    section = readme.split("## Supported products", 1)[1].split("\n## ", 1)[0]
    rows = [line.strip("|").split("|") for line in section.splitlines() if line.startswith("|")]
    return {tuple(map(plain, row)) for row in rows[2:]}


def page_products(page: str) -> set[tuple[str, ...]]:
    body = page.split('id="products-table"', 1)[1].split("<tbody>", 1)[1].split("</tbody>", 1)[0]
    return {tuple(map(plain, re.findall(r"<t[hd][^>]*>(.*?)</t[hd]>", row))) for row in re.findall(r"<tr>(.*?)</tr>", body)}


def main() -> int:
    readme = (ROOT / "README.md").read_text(encoding="utf-8")
    page = (ROOT / "site/index.html").read_text(encoding="utf-8")
    picker = set(re.findall(r'^    name: "([\w-]+)"', (ROOT / "site/app.js").read_text(encoding="utf-8"), re.MULTILINE))
    in_readme = set(REPOSITORY.findall(readme)) - {HUB}
    in_page = set(REPOSITORY.findall(page)) - {HUB}
    task_table = page.split('id="libraries"', 1)[1].split("</table>", 1)[0]
    problems = [
        *(f"library only in the README: {name}" for name in sorted(in_readme - in_page)),
        *(f"library only on the page: {name}" for name in sorted(in_page - in_readme)),
        *(f"library in only one of the picker and the table: {name}" for name in sorted(picker ^ set(REPOSITORY.findall(task_table)))),
        *(f"product row only in the README: {row}" for row in sorted(readme_products(readme) - page_products(page))),
        *(f"product row only on the page: {row}" for row in sorted(page_products(page) - readme_products(readme))),
    ]
    print("\n".join(problems) or f"README and page agree: {len(in_readme)} libraries, {len(page_products(page))} products")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
