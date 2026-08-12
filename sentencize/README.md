# sentencize

Rule-based **sentence boundary detection** for English — a pure-Rust, zero-dependency answer to the segmentation step usually delegated to Python (nltk / pysbd) in document, RAG and LLM-chunking pipelines.

Handles abbreviations (customizable list), decimals & versions, initials, ellipses, multi-terminators (`?!`), and closing quotes/brackets. Returns byte spans into the original text (lossless, allocation-light).

```rust
let sents = sentencize::split("Dr. Smith left at 3.5 p.m. sharp. He said \"Go.\"");
assert_eq!(sents.len(), 2);
```

License: MIT OR Apache-2.0
