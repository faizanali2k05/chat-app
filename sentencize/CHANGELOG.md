# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-08-15

Initial release.

### Added

- `Segmenter` — configurable rule-based sentence segmenter.
  - `Segmenter::default()` with a built-in English abbreviation list.
  - `Segmenter::new()` to supply a custom abbreviation list.
  - `Segmenter::add_abbreviation()` to extend an existing segmenter.
  - `Segmenter::sentences()` returning borrowed `&str` slices.
  - `Segmenter::spans()` returning whitespace-trimmed byte spans.
- `split()` convenience function using the default English rules.
- Boundary rules for abbreviations, decimals and dotted versions, single
  initials, ASCII and Unicode ellipses, runs of terminators (`?!`, `!!!`), and
  closing quotes/brackets following a terminator.

[0.1.0]: https://github.com/faizanali2k05/sentencize/releases/tag/v0.1.0
