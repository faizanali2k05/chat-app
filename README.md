# sentencize

[![crates.io](https://img.shields.io/crates/v/sentencize.svg)](https://crates.io/crates/sentencize)
[![docs.rs](https://docs.rs/sentencize/badge.svg)](https://docs.rs/sentencize)

Rule-based sentence boundary detection for English text — pure Rust, zero
dependencies, no `unsafe`.

```sh
cargo add sentencize
```

```rust
let sentences = sentencize::split("Dr. Smith left at 3.5 p.m. sharp. He said \"Go.\"");
assert_eq!(sentences.len(), 2);
```

The crate itself lives in [`sentencize/`](sentencize/) — see its
[README](sentencize/README.md) for full documentation, or the API docs on
[docs.rs](https://docs.rs/sentencize).

## Repository layout

```
.
├── Cargo.toml              workspace manifest
└── sentencize/             the published crate
    ├── Cargo.toml
    ├── CHANGELOG.md
    ├── LICENSE-APACHE
    ├── LICENSE-MIT
    ├── README.md           crate documentation (shown on crates.io)
    ├── examples/
    │   └── basic.rs
    └── src/
        └── lib.rs
```

## Development

```sh
cargo build --workspace
cargo test --workspace
cargo run -p sentencize --example basic
cargo doc -p sentencize --open
```

## License

Dual-licensed under [MIT](sentencize/LICENSE-MIT) or
[Apache-2.0](sentencize/LICENSE-APACHE), at your option.
