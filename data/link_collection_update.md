# Link collection update — 2026-09-09

Processed `links_to_add.txt` against `link_collection.xlsx`, matching normalized URLs, redirects, YouTube video IDs and equivalent article paths. Existing descriptions were retained, with missing metadata filled where it could be verified.

## Result

- 127 distinct submitted URL targets after collapsing four repeated/alternate URLs.
- 30 targets already existed; no duplicate rows were added for them.
- 99 rows appended: 97 new URL targets and two recovered notes.
- 97 of the appended rows are ready for the website; two remain pending.
- 18 existing rows enriched or corrected (49 cells).
- 168 workbook records in total; 165 publishable links across 11 categories.
- Original column widths, styles, existing values outside the listed edits, historical `date_added` values and workbook features preserved. The filter now covers `A1:I171`.
- New rows use `2026-09-09` for `date_added`. Unknown dates/authors remain blank. Year-only and month-only dates remain text at their known precision.

## Unresolved items

| Item | Location | Result |
| --- | --- | --- |
| [regionaltantrums YouTube channel](https://www.youtube.com/@regionaltantrums/videos) | Row 170 | Returned HTTP 404. The creator's GitHub profile confirms the channel link, but its content/title could not be verified. |
| [Reddit shared link](https://www.reddit.com/r/rust/s/tSz2oEIlRd) | Row 171 | Reddit blocked access; the intended post's title, author and content could not be established. |
| Euro Transfers | Original input note | No URL supplied and no unambiguous target identified. Not added as a guessed link. |

The two pending spreadsheet rows retain their URLs and explanatory comments, with blank titles so the converter excludes them. Fill their titles and remaining metadata once verified, then regenerate the page.

The pre-existing “The Annotated Diffusion Model” entry at row 11 still has no URL and remains excluded from the page.

## Notes resolved

| Input note | Result |
| --- | --- |
| The path of a packet through the linux kernel | Added [the exact-title TUM paper](https://www.net.in.tum.de/fileadmin/TUM/NET/NET-2024-04-1/NET-2024-04-1_16.pdf), row 156. |
| Peter W (@wang.social) | Added [the public Bluesky profile](https://bsky.app/profile/wang.social), row 167. |
| Jeff Dean numbers everyone should know | Matched the existing latency reference, row 63; filled its comment and media. |
| Jane Street Rust for Everyone | Matched the existing Will Crichton video, row 42; filled date and media. |

## Source handling

- Repaired moved links for the Kafka internals article, BIS Project Spectrum, TenneT's “Quo vadis Elektrolyse” report and Reinforced Knowledge's uv packaging guide using the corresponding publisher pages or official PDF.
- Followed verified redirects for repositories and other moved pages, including RuView, cookiecutter-uv, GPS, Bhargav's VPS guide, Mergify, Rust Atomics and Locks, Vector Culture and Stanford CS336.
- Removed tracking parameters and normalized new YouTube links and bare domains.
- The two 0xshadow articles were readable through indexed page content; their live domain did not resolve during direct retrieval. Their original URLs are retained. The existing `fstrings.wtf` link also failed DNS and was left unchanged.
- Descriptions for the By Hand Fourier-transform article and Vector Culture article use the public previews, and note that full text requires a subscription.
- Video entries use public publisher metadata/descriptions; they are not summaries of a complete viewing.
- The Hacker News spaced-repetition discussion is retained as a distinct discussion accompanying the already-listed original article.
- “Operating System in 1,000 Lines” moved from Rust to Software Development because its tutorial implements the OS in C.

## Existing entries matched

These submitted targets were already present; row numbers refer to the preserved original positions.

| Row | Existing title |
| --- | --- |
| 35 | Rust Performance Book |
| 36 | Operating System in 1,000 Lines  |
| 37 | Google Comprehensive Rust Tutorial |
| 38 | Modern Rust CLI tools |
| 39 | Axum Back Series – Introduction |
| 40 | Rust container cheat sheet |
| 41 | Elements of Rust – Core Types and Traits |
| 42 | Rust for Everyone |
| 45 | Understanding Serde |
| 53 | Writing an OS in Rust |
| 51 | Blog by prominent Rust developer Steve Klabnik  |
| 47 | The definitive guide to error handling in Rust |
| 16 | Modern Monetary Theory – An Overview |
| 64 | Testing Distributed Systems |
| 30 | A comprehensive guide to python project management |
| 2 | DBSP: Automatic incremental view maintenance for rich query languages |
| 3 | Database Internals: Working with IO |
| 46 | Lies we tell ourselves to keep using Golang  |
| 69 | Visualizing all books of the world in ISBN-Space |
| 48 | The power of interning: making a time series database 2000x smaller in Rust |
| 70 | How fast the days are getting longer |
| 49 | 100 Most Watched Rust Talks Of 2024 |
| 50 | Type theory for busy engineers |
| 20 |  Why governments are 'addicted' to debt |
| 52 | Implementation of Rust panics in the standard library  |
| 65 | Best practices for RESTful web API design |
| 32 | fstrings.wtf |
| 31 | From Async/Await to Virtual Threads |
| 66 | What Color is Your Function? |
| 4 | Lessons from scaling PostgreSQL queues to 100k events per second |

## Converter and validation

The converter now escapes text/HTML attributes, formats native Excel dates as `YYYY-MM-DD`, and prefixes bare domains with `https://`. It continues to skip rows without a category, title or URL.

Validation passed: four converter regression tests; every intended workbook edit and preserved original value/style checked; original workbook package parts retained; no normalized duplicate URLs; all 165 publishable workbook URLs present in the generated HTML; all 11 category anchors matched; representative workbook ranges rendered and inspected; `make link-collection` successful; Hugo build successful; browser layout and category navigation checked.

Generated output: `content/link-collection/link_collection.html`.
Regenerate with `make link-collection` or `python scripts/python/link_collection_converter.py` in an environment with the project's dependencies.
