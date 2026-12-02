# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.0.0] - 2026-12-02

### Added

- `randomBase` option to the `seal` function and `--random-base` option to the
  `seal` CLI command to use a random base for the time-lock puzzle again.

### Changed

- **Breaking:** Time-lock puzzles now use a base of 2 by default, reducing
  envelope size and ensuring the GCD of the base and modulus is 1. New envelopes
  cannot be unsealed in v1, though v1 envelopes remain compatible with v2.

## [1.1.0] - 2026-11-17

### Added

- Dark mode support based on the computed `color-scheme` property of the widget.

## [1.0.6] - 2026-11-11

### Fixed

- Incomplete widget cleanup when removing multiple child nodes.
- Unwanted selectability of widget text in WebKit browsers.

### Security

- Hardened prime generation in Node.js by extracting primes from RSA key pairs
  instead of generating them independently, eliminating the possibility of close
  primes and protecting against Fermat factorization.

## [1.0.5] - 2026-11-07

### Fixed

- Widget overflow in constrained layouts and full-width breakout in old browsers.
- Abrupt disappearance of floating widgets triggered by output transitions.

## [1.0.4] - 2026-11-06

### Security

- Aligned time-lock puzzle construction with the original RSW formulation by
  eliminating the possibility of creating trivial puzzles with a base of 0 or 1.

## [1.0.3] - 2026-11-04

### Fixed

- Unwanted layout shifts affecting floating widgets and their outputs.
- Unintuitive focus order and focus loss during the fadeout of floating widgets.
- Potential screen reader mispronunciations due to missing `lang` attribute.

## [1.0.2] - 2026-11-02

### Fixed

- Sourcemaps pointing to missing source files in the npm release. To avoid
  downstream warnings while keeping the installation size small, sourcemaps are
  now omitted from the unbundled build.

## [1.0.1] - 2026-10-31

### Fixed

- Unnecessary computation in insecure browser contexts. The `unseal` function
  (and consequently `unsealInWorker`) now fails fast when the Web Crypto API is
  not available to avoid solving time-lock puzzles for payloads that cannot be
  decrypted.

## [1.0.0] - 2026-10-29

_Initial release._

[Unreleased]: https://github.com/jo-phil/treadwheel/compare/2.0.0...HEAD
[2.0.0]: https://github.com/jo-phil/treadwheel/releases/tag/2.0.0
[1.1.0]: https://github.com/jo-phil/treadwheel/releases/tag/1.1.0
[1.0.6]: https://github.com/jo-phil/treadwheel/releases/tag/1.0.6
[1.0.5]: https://github.com/jo-phil/treadwheel/releases/tag/1.0.5
[1.0.4]: https://github.com/jo-phil/treadwheel/releases/tag/1.0.4
[1.0.3]: https://github.com/jo-phil/treadwheel/releases/tag/1.0.3
[1.0.2]: https://github.com/jo-phil/treadwheel/releases/tag/1.0.2
[1.0.1]: https://github.com/jo-phil/treadwheel/releases/tag/1.0.1
[1.0.0]: https://github.com/jo-phil/treadwheel/releases/tag/1.0.0
