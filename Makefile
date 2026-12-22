# One entry point for every check, the same locally as in CI (`Verify`).
# The parts do not depend on each other and run at the same time, except that
# the Rust build embeds dist/, which verify-build writes.

CARGO_MANIFEST = src-tauri/Cargo.toml

.PHONY: verify verify-format verify-lint verify-test verify-build \
	verify-rust-format verify-rust

verify:
	@$(MAKE) --no-print-directory -j4 verify-format verify-lint verify-test \
		verify-build verify-rust-format verify-rust
	@echo "verify: all checks passed"

verify-format:
	npx prettier --check .

verify-lint:
	npm run lint

verify-test:
	npm test

# Type checks, then builds the frontend.
verify-build:
	npm run build

verify-rust-format:
	cargo fmt --manifest-path $(CARGO_MANIFEST) --check

verify-rust: verify-build
	cargo clippy --manifest-path $(CARGO_MANIFEST) --all-targets -- -D warnings
	cargo test --manifest-path $(CARGO_MANIFEST)
