"""Regression checks for spreadsheet values that need special HTML handling."""

from datetime import datetime
from html.parser import HTMLParser
import unittest

import pandas as pd

from link_collection_converter import generate_sections, optional_text


class LinksParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.tags = []
        self.text = []

    def handle_starttag(self, tag, attrs):
        self.tags.append(tag)
        if tag == "a":
            self.links.append(dict(attrs)["href"])

    def handle_data(self, data):
        self.text.append(data)


class LinkCollectionTests(unittest.TestCase):
    def test_metadata_and_urls_round_trip_as_text(self):
        row = dict(category="Rust & Python", title="Types <T> & traits",
                   url='https://example.com/?a=1&b="two"', author="A & B",
                   keywords="<script>", comment="Box<dyn Error + Send + Sync + 'static>",
                   media="blog & code", date=datetime(2026, 9, 9))
        toc, lines = generate_sections(pd.DataFrame([row]))
        parser = LinksParser()
        parser.feed("\n".join(toc + lines))
        self.assertEqual(parser.links, ["#rust-&-python", row["url"]])
        self.assertNotIn("script", parser.tags)
        for key in ("title", "author", "keywords", "comment"):
            self.assertIn(row[key], "".join(parser.text))
        self.assertIn("blog & code | 2026-09-09", "".join(parser.text))

    def test_bare_domains_are_external_links(self):
        _, lines = generate_sections(pd.DataFrame([
            dict(category="Rust", title="OS", url="1000os.seiya.me/en/")]))
        self.assertIn('href="https://1000os.seiya.me/en/"', "\n".join(lines))

    def test_sorting_and_incomplete_rows(self):
        rows = [dict(category="Rust", title="Z", url="https://example.com/z"),
                dict(category="Database", title="A", url="https://example.com/a"),
                dict(category="Rust", title="B", url="https://example.com/b"),
                dict(category="Rust", title="Missing URL"), {}]
        toc, lines = generate_sections(pd.DataFrame(rows))
        parser = LinksParser()
        parser.feed("\n".join(lines))
        self.assertEqual(parser.links, ["https://example.com/a", "https://example.com/b", "https://example.com/z"])
        self.assertEqual(len(toc), 2)
        self.assertNotIn("nan", "\n".join(lines))

    def test_optional_dates_keep_existing_text_conventions(self):
        self.assertIsNone(optional_text(pd.NaT))
        self.assertIsNone(optional_text(" "))
        self.assertEqual(optional_text(pd.Timestamp("2024-11-19")), "2024-11-19")
        self.assertEqual(optional_text("2021-2024"), "2021-2024")


if __name__ == "__main__":
    unittest.main()
